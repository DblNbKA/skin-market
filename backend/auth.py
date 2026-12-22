import os
import re
from urllib.parse import urlencode
import httpx
from dotenv import load_dotenv
from fastapi import APIRouter, Request, Response, HTTPException
from fastapi.responses import RedirectResponse
from pydantic import BaseModel

from database import upsert_user, get_user_by_steam_id, update_user_profile
from get_steam_profile import get_steam_profile

load_dotenv()

router = APIRouter()

STEAM_OPENID_URL = "https://steamcommunity.com/openid/login"
BASE_URL = os.getenv("BASE_URL", "http://localhost:8000")
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5500/index.html")


class ProfileUpdate(BaseModel):
    email: str = ""
    trade_url: str = ""


@router.get("/auth/steam")
def auth_steam():
    params = {
        "openid.ns": "http://specs.openid.net/auth/2.0",
        "openid.mode": "checkid_setup",
        "openid.return_to": f"{BASE_URL}/auth/steam/return",
        "openid.realm": BASE_URL,
        "openid.identity": "http://specs.openid.net/auth/2.0/identifier_select",
        "openid.claimed_id": "http://specs.openid.net/auth/2.0/identifier_select",
    }
    return RedirectResponse(f"{STEAM_OPENID_URL}?{urlencode(params)}")


@router.get("/auth/steam/return")
async def auth_steam_return(request: Request):
    params = dict(request.query_params)
    params["openid.mode"] = "check_authentication"

    async with httpx.AsyncClient() as client:
        check_resp = await client.post(STEAM_OPENID_URL, data=params)

    if "is_valid:true" not in check_resp.text:
        raise HTTPException(status_code=401, detail="Неверная подпись Steam OpenID")

    claimed_id = request.query_params.get("openid.claimed_id", "")
    match = re.search(r"/id/(\d+)$", claimed_id)
    if not match:
        raise HTTPException(status_code=400, detail="SteamID не найден")

    steam_id = match.group(1)

    try:
        profile = get_steam_profile(steam_id)
        username = profile["username"] or f"Steam_{steam_id[-6:]}"
        avatar_url = profile["avatar_url"]
    except Exception:
        username = f"Steam_{steam_id[-6:]}"
        avatar_url = ""

    upsert_user(steam_id, username, avatar_url)

    response = RedirectResponse(url=FRONTEND_URL)
    response.set_cookie(
        key="steam_id",
        value=steam_id,
        httponly=True,
        samesite="lax",
        secure=False,
    )
    return response


@router.get("/api/me")
def get_me(request: Request):
    steam_id = request.cookies.get("steam_id")
    if not steam_id:
        return {"isLoggedIn": False}

    user = get_user_by_steam_id(steam_id)
    if not user:
        return {"isLoggedIn": False}

    return {"isLoggedIn": True, "user": user}


@router.post("/api/profile")
def save_profile(data: ProfileUpdate, request: Request):
    steam_id = request.cookies.get("steam_id")
    if not steam_id:
        raise HTTPException(status_code=401, detail="Не авторизован")

    updated = update_user_profile(steam_id, data.email, data.trade_url)
    return {"ok": True, "user": updated}


@router.post("/auth/logout")
def logout(response: Response):
    response.delete_cookie("steam_id")
    return {"ok": True}