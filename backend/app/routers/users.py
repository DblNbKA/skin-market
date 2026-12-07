from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.deps import get_current_user
from app.models import Trade, User
from app.schemas import TradeOut, TradeUrlIn, UserOut
from app.steam import is_valid_trade_url

router = APIRouter(prefix="/users", tags=["users"])


@router.get("/me", response_model=UserOut)
async def me(user: User = Depends(get_current_user)):
    return user


@router.put("/me/trade-url", response_model=UserOut)
async def set_trade_url(
    body: TradeUrlIn,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    url = body.trade_url.strip()
    if not is_valid_trade_url(url, user.steam_id):
        raise HTTPException(
            status_code=422,
            detail="Некорректный Trade URL (или он принадлежит другому аккаунту Steam)",
        )
    user.trade_url = url
    await db.commit()
    return user


@router.get("/me/trades", response_model=list[TradeOut])
async def my_trades(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    res = await db.execute(
        select(Trade).where(Trade.user_id == user.id).order_by(Trade.id.desc()).limit(100)
    )
    return res.scalars().all()
