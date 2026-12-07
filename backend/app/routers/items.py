import math
from datetime import datetime, timezone
from decimal import Decimal
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import contains_eager

from app.database import get_db
from app.deps import get_current_user
from app.models import (
    InventoryItem, ItemCatalog, ItemStatus, Trade, TradeStatus, TradeType,
    Transaction, TransactionStatus, TransactionType, User,
)
from app.schemas import BuyResult, ItemOut, ItemsPage

router = APIRouter(prefix="/items", tags=["items"])

SORTS = {
    "price_asc": (InventoryItem.price.asc(), InventoryItem.id.asc()),
    "price_desc": (InventoryItem.price.desc(), InventoryItem.id.asc()),
    "float_asc": (InventoryItem.float_value.asc().nulls_last(), InventoryItem.id.asc()),
    "float_desc": (InventoryItem.float_value.desc().nulls_last(), InventoryItem.id.asc()),
    "newest": (InventoryItem.id.desc(),),
}


def _escape_like(s: str) -> str:
    return s.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")


@router.get("", response_model=ItemsPage)
async def list_items(
    search: str | None = Query(None, max_length=100),
    exterior: str | None = Query(None, max_length=64),
    min_price: Decimal | None = Query(None, ge=0),
    max_price: Decimal | None = Query(None, ge=0),
    min_float: float | None = Query(None, ge=0, le=1),
    max_float: float | None = Query(None, ge=0, le=1),
    sort: Literal["price_asc", "price_desc", "float_asc", "float_desc", "newest"] = "price_asc",
    page: int = Query(1, ge=1),
    per_page: int = Query(24, ge=1, le=100),
    db: AsyncSession = Depends(get_db),
):
    filters = [InventoryItem.status == ItemStatus.AVAILABLE]
    if search:
        filters.append(
            ItemCatalog.market_hash_name.ilike(f"%{_escape_like(search)}%", escape="\\")
        )
    if exterior:
        filters.append(ItemCatalog.exterior == exterior)
    if min_price is not None:
        filters.append(InventoryItem.price >= min_price)
    if max_price is not None:
        filters.append(InventoryItem.price <= max_price)
    if min_float is not None:
        filters.append(InventoryItem.float_value >= min_float)
    if max_float is not None:
        filters.append(InventoryItem.float_value <= max_float)

    total = (
        await db.execute(
            select(func.count())
            .select_from(InventoryItem)
            .join(ItemCatalog, InventoryItem.catalog_id == ItemCatalog.id)
            .where(*filters)
        )
    ).scalar_one()

    rows = (
        await db.execute(
            select(InventoryItem)
            .join(ItemCatalog, InventoryItem.catalog_id == ItemCatalog.id)
            .options(contains_eager(InventoryItem.catalog))
            .where(*filters)
            .order_by(*SORTS[sort])
            .limit(per_page)
            .offset((page - 1) * per_page)
        )
    ).scalars().all()

    return ItemsPage(
        items=[
            ItemOut(
                id=i.id,
                asset_id=i.asset_id,
                name=i.catalog.market_hash_name,
                exterior=i.catalog.exterior,
                rarity=i.catalog.rarity,
                icon_url=i.catalog.icon_url,
                float_value=i.float_value,
                paint_seed=i.paint_seed,
                stickers=i.stickers,
                price=i.price,
            )
            for i in rows
        ],
        total=total,
        page=page,
        pages=max(1, math.ceil(total / per_page)),
    )


@router.post("/{item_id}/buy", response_model=BuyResult)
async def buy_item(
    item_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    # Порядок блокировок всегда один: сначала пользователь, потом товар.
    # populate_existing: пользователь уже загружен в get_current_user, и без этого
    # после ожидания блокировки в памяти остался бы устаревший баланс.
    user = (
        await db.execute(
            select(User)
            .where(User.id == current_user.id)
            .with_for_update()
            .execution_options(populate_existing=True)
        )
    ).scalar_one()

    item = (
        await db.execute(
            select(InventoryItem)
            .where(InventoryItem.id == item_id)
            .with_for_update()
            .execution_options(populate_existing=True)
        )
    ).scalar_one_or_none()

    if item is None:
        raise HTTPException(status_code=404, detail="Скин не найден")
    if item.status != ItemStatus.AVAILABLE:
        raise HTTPException(status_code=409, detail="Скин уже куплен или недоступен")
    if item.unlock_at and item.unlock_at > datetime.now(timezone.utc):
        raise HTTPException(status_code=409, detail="Скин ещё в трейд-бане")
    if item.seller_id == user.id:
        raise HTTPException(status_code=400, detail="Нельзя купить собственный скин")
    if not user.trade_url:
        raise HTTPException(status_code=400, detail="Укажите Trade URL в профиле")
    if user.balance < item.price:
        raise HTTPException(status_code=402, detail="Недостаточно средств на балансе")

    user.balance -= item.price
    item.status = ItemStatus.RESERVED
    item.buyer_id = user.id

    trade = Trade(
        user_id=user.id,
        bot_id=item.bot_id,
        trade_type=TradeType.WITHDRAW,
        status=TradeStatus.PENDING,
        items_data={"inventory_item_id": item.id, "asset_id": item.asset_id},
        total_amount=item.price,
    )
    db.add(trade)
    await db.flush()  # получаем trade.id

    db.add(
        Transaction(
            user_id=user.id,
            amount=-item.price,
            type=TransactionType.SKIN_BUY,
            status=TransactionStatus.COMPLETED,
            external_tx_id=f"trade:{trade.id}",
        )
    )
    await db.commit()

    return BuyResult(
        message="Покупка успешна! Трейд поставлен в очередь на отправку.",
        trade_id=trade.id,
        new_balance=user.balance,
    )
