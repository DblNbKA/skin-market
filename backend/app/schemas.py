from datetime import datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict


class ItemOut(BaseModel):
    id: int
    asset_id: str
    name: str
    exterior: str | None
    rarity: str | None
    icon_url: str | None
    float_value: float | None
    paint_seed: int | None
    stickers: dict | list | None
    price: Decimal


class ItemsPage(BaseModel):
    items: list[ItemOut]
    total: int
    page: int
    pages: int


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    steam_id: str
    username: str
    avatar_url: str | None
    trade_url: str | None
    balance: Decimal
    is_admin: bool


class TradeUrlIn(BaseModel):
    trade_url: str


class TradeOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    trade_type: str
    status: str
    steam_offer_id: str | None
    total_amount: Decimal
    created_at: datetime


class BuyResult(BaseModel):
    message: str
    trade_id: int
    new_balance: Decimal
