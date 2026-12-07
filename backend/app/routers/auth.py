from fastapi import APIRouter, Depends, HTTPException, Request
from fastapi.responses import RedirectResponse
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.database import get_db
from app.models import User
from app.security import create_access_token
from app.steam import build_login_url, fetch_profile, verify_callback

router = APIRouter(prefix="/auth", tags=["auth"])

CALLBACK_PATH = "/auth/steam/callback"


@router.get("/steam/login")
async def steam_login():
    url = build_login_url(
        return_to=settings.BACKEND_URL + CALLBACK_PATH,
        realm=settings.BACKEND_URL,
    )
    return RedirectResponse(url)


@router.get("/steam/callback")
async def steam_callback(request: Request, db: AsyncSession = Depends(get_db)):
    steam_id = await verify_callback(
        dict(request.query_params), settings.BACKEND_URL + CALLBACK_PATH
    )
    if not steam_id:
        raise HTTPException(status_code=400, detail="Не удалось подтвердить вход через Steam")

    username, avatar = await fetch_profile(steam_id)

    async def find() -> User | None:
        res = await db.execute(select(User).where(User.steam_id == steam_id))
        return res.scalar_one_or_none()

    user = await find()
    if user is None:
        user = User(steam_id=steam_id, username=username, avatar_url=avatar)
        db.add(user)
        try:
            await db.commit()
        except IntegrityError:  # два первых входа одновременно
            await db.rollback()
            user = await find()
    else:
        user.username, user.avatar_url = username, avatar
        await db.commit()

    if user is None or user.is_banned:
        raise HTTPException(status_code=403, detail="Аккаунт недоступен")

    response = RedirectResponse(settings.FRONTEND_URL)
    response.set_cookie(
        "access_token",
        create_access_token(user.id),
        httponly=True,
        samesite="lax",
        secure=settings.COOKIE_SECURE,
        max_age=settings.JWT_EXPIRE_MINUTES * 60,
    )
    return response


@router.post("/logout")
async def logout():
    response = RedirectResponse(settings.FRONTEND_URL, status_code=303)
    response.delete_cookie("access_token")
    return response
