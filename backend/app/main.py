from decimal import Decimal
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models import User, InventoryItem, ItemStatus, Trade

app = FastAPI(title="SkinMarket API")


# 1. Получить список всех доступных скинов на витрине
@app.get("/items")
async def get_items(
    search: str | None = None,
    max_price: Decimal | None = None,
    db: AsyncSession = Depends(get_db),
):
    query = (
        select(InventoryItem)
        .options(selectinload(InventoryItem.catalog))
        .where(InventoryItem.status == ItemStatus.AVAILABLE)
    )

    if max_price is not None:
        query = query.where(InventoryItem.price <= max_price)

    result = await db.execute(query)
    items = result.scalars().all()

    # Фильтр по названию из связанного справочника
    if search:
        items = [i for i in items if search.lower() in i.catalog.market_hash_name.lower()]

    return [
        {
            "id": item.id,
            "asset_id": item.asset_id,
            "name": item.catalog.market_hash_name,
            "exterior": item.catalog.exterior,
            "float": item.float_value,
            "stickers": item.stickers,
            "price": item.price,
            "bot_id": item.bot_id,
        }
        for item in items
    ]


# 2. Купить скин (с блокировкой строки от двойной покупки)
@app.post("/items/{item_id}/buy")
async def buy_item(
    item_id: int,
    user_id: int = 1,  # Временно передаём ID вручную, пока не прикрутили JWT-авторизацию
    db: AsyncSession = Depends(get_db),
):
    # Блокируем строку товара в PostgreSQL до конца транзакции
    item_res = await db.execute(
        select(InventoryItem).where(InventoryItem.id == item_id).with_for_update()
    )
    item = item_res.scalar_one_or_none()

    if not item or item.status != ItemStatus.AVAILABLE:
        raise HTTPException(status_code=400, detail="Скин уже куплен или недоступен")

    # Блокируем строку пользователя, чтобы баланс не ушёл в минус при двух кликах
    user_res = await db.execute(
        select(User).where(User.id == user_id).with_for_update()
    )
    user = user_res.scalar_one_or_none()

    if not user:
        raise HTTPException(status_code=404, detail="Пользователь не найден")
    if not user.trade_url:
        raise HTTPException(status_code=400, detail="Укажите Trade URL в профиле")
    if user.balance < item.price:
        raise HTTPException(status_code=400, detail="Недостаточно средств на балансе")

    # Проводим сделку
    user.balance -= item.price
    item.status = ItemStatus.RESERVED
    item.buyer_id = user.id

    # Создаём задачу в очередь для Steam-бота
    new_trade = Trade(
        user_id=user.id,
        bot_id=item.bot_id,
        trade_type="withdraw",
        status="pending",
        items_data={"inventory_item_id": item.id, "asset_id": item.asset_id},
        total_amount=item.price,
    )
    db.add(new_trade)
    await db.commit()

    return {
        "message": "Покупка успешна! Трейд поставлен в очередь на отправку.",
        "trade_id": new_trade.id,
        "new_balance": user.balance,
    }


# 3. Проверить статус пользователя и его активные трейды
@app.get("/users/{user_id}")
async def get_user_profile(user_id: int, db: AsyncSession = Depends(get_db)):
    user = await db.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="Пользователь не найден")

    trades_res = await db.execute(select(Trade).where(Trade.user_id == user_id))
    trades = trades_res.scalars().all()

    return {
        "username": user.username,
        "balance": user.balance,
        "trade_url": user.trade_url,
        "trades": trades,
    }