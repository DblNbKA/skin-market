import enum
from datetime import datetime
from decimal import Decimal

from sqlalchemy import (
    CheckConstraint, DateTime, Enum, ForeignKey, Index, JSON, Numeric, String, Text, func,
)
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


def pg_enum(enum_cls: type[enum.Enum]) -> Enum:
    """В БД хранятся значения ('available'), а не имена членов ('AVAILABLE')."""
    return Enum(
        enum_cls,
        values_callable=lambda e: [m.value for m in e],
        name=enum_cls.__name__.lower(),
    )


class ItemStatus(str, enum.Enum):
    AVAILABLE = "available"
    RESERVED = "reserved"
    TRADE_LOCK = "trade_lock"
    SOLD = "sold"


class TradeType(str, enum.Enum):
    DEPOSIT = "deposit_skin"
    WITHDRAW = "withdraw_skin"


class TradeStatus(str, enum.Enum):
    PENDING = "pending"
    SENT = "sent"
    ACCEPTED = "accepted"
    COMMITTED = "committed"
    DECLINED = "declined"
    ERROR = "error"


class TransactionType(str, enum.Enum):
    SKIN_SALE = "skin_sale"
    SKIN_BUY = "skin_buy"
    CRYPTO_DEPOSIT = "crypto_deposit"
    CRYPTO_WITHDRAW = "crypto_withdraw"


class TransactionStatus(str, enum.Enum):
    PENDING = "pending"
    COMPLETED = "completed"
    FAILED = "failed"


class User(Base):
    __tablename__ = "users"
    __table_args__ = (CheckConstraint("balance >= 0", name="ck_users_balance_non_negative"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    steam_id: Mapped[str] = mapped_column(String(32), unique=True, index=True)
    username: Mapped[str] = mapped_column(String(100))
    avatar_url: Mapped[str | None] = mapped_column(String(255))
    trade_url: Mapped[str | None] = mapped_column(String(255))
    balance: Mapped[Decimal] = mapped_column(Numeric(12, 2), default=Decimal("0.00"))
    is_admin: Mapped[bool] = mapped_column(default=False)
    is_banned: Mapped[bool] = mapped_column(default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())


class BotAccount(Base):
    __tablename__ = "bot_accounts"

    id: Mapped[int] = mapped_column(primary_key=True)
    steam_id: Mapped[str] = mapped_column(String(32), unique=True)
    login: Mapped[str] = mapped_column(String(100))
    # Все три поля хранятся ЗАШИФРОВАННЫМИ (app.security.encrypt_secret)
    password_encrypted: Mapped[str] = mapped_column(String(512))
    shared_secret_encrypted: Mapped[str] = mapped_column(String(512))
    identity_secret_encrypted: Mapped[str] = mapped_column(String(512))
    proxy_url: Mapped[str | None] = mapped_column(String(255))
    is_active: Mapped[bool] = mapped_column(default=True)

    items: Mapped[list["InventoryItem"]] = relationship(back_populates="bot")


class ItemCatalog(Base):
    __tablename__ = "items_catalog"

    id: Mapped[int] = mapped_column(primary_key=True)
    market_hash_name: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    app_id: Mapped[int] = mapped_column(default=730)
    icon_url: Mapped[str | None] = mapped_column(String(500))
    rarity: Mapped[str | None] = mapped_column(String(64))
    exterior: Mapped[str | None] = mapped_column(String(64), index=True)
    base_price: Mapped[Decimal] = mapped_column(Numeric(10, 2))


class InventoryItem(Base):
    __tablename__ = "inventory_items"
    __table_args__ = (
        CheckConstraint("price > 0", name="ck_inventory_price_positive"),
        Index("ix_inventory_status_price", "status", "price"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    asset_id: Mapped[str] = mapped_column(String(64), unique=True, index=True)
    catalog_id: Mapped[int] = mapped_column(ForeignKey("items_catalog.id"), index=True)
    bot_id: Mapped[int] = mapped_column(ForeignKey("bot_accounts.id"))
    seller_id: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    buyer_id: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)

    float_value: Mapped[float | None] = mapped_column(nullable=True, index=True)
    paint_seed: Mapped[int | None] = mapped_column(nullable=True)
    stickers: Mapped[dict | list | None] = mapped_column(JSON, nullable=True)
    price: Mapped[Decimal] = mapped_column(Numeric(10, 2))
    status: Mapped[ItemStatus] = mapped_column(
        pg_enum(ItemStatus), default=ItemStatus.AVAILABLE, index=True
    )
    unlock_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    catalog: Mapped["ItemCatalog"] = relationship()
    bot: Mapped["BotAccount"] = relationship(back_populates="items")


class Trade(Base):
    __tablename__ = "trades"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    bot_id: Mapped[int] = mapped_column(ForeignKey("bot_accounts.id"))
    steam_offer_id: Mapped[str | None] = mapped_column(String(64), index=True)

    trade_type: Mapped[TradeType] = mapped_column(pg_enum(TradeType))
    status: Mapped[TradeStatus] = mapped_column(
        pg_enum(TradeStatus), default=TradeStatus.PENDING, index=True
    )
    items_data: Mapped[dict] = mapped_column(JSON)
    total_amount: Mapped[Decimal] = mapped_column(Numeric(12, 2))
    error_message: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )


class Transaction(Base):
    """Журнал движения денег. amount < 0 — списание, > 0 — начисление."""

    __tablename__ = "transactions"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    amount: Mapped[Decimal] = mapped_column(Numeric(12, 2))
    type: Mapped[TransactionType] = mapped_column(pg_enum(TransactionType))
    status: Mapped[TransactionStatus] = mapped_column(
        pg_enum(TransactionStatus), default=TransactionStatus.PENDING
    )
    external_tx_id: Mapped[str | None] = mapped_column(String(128), index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
