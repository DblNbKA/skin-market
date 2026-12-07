import re
from urllib.parse import urlencode

import httpx

from app.config import settings

STEAM_OPENID_URL = "https://steamcommunity.com/openid/login"
_CLAIMED_RE = re.compile(r"^https://steamcommunity\.com/openid/id/(\d{17})$")
_TRADE_URL_RE = re.compile(
    r"^https://steamcommunity\.com/tradeoffer/new/\?partner=(\d+)&token=([A-Za-z0-9_-]{8})$"
)
STEAM_ID64_BASE = 76561197960265728


def build_login_url(return_to: str, realm: str) -> str:
    params = {
        "openid.ns": "http://specs.openid.net/auth/2.0",
        "openid.mode": "checkid_setup",
        "openid.return_to": return_to,
        "openid.realm": realm,
        "openid.identity": "http://specs.openid.net/auth/2.0/identifier_select",
        "openid.claimed_id": "http://specs.openid.net/auth/2.0/identifier_select",
    }
    return f"{STEAM_OPENID_URL}?{urlencode(params)}"


async def verify_callback(params: dict[str, str], expected_return_to: str) -> str | None:
    """Проверяет ответ Steam OpenID и возвращает steam_id64 или None."""
    if params.get("openid.mode") != "id_res":
        return None
    if params.get("openid.op_endpoint") != STEAM_OPENID_URL:
        return None
    if params.get("openid.return_to") != expected_return_to:
        return None
    claimed = params.get("openid.claimed_id", "")
    if params.get("openid.identity") != claimed:
        return None
    match = _CLAIMED_RE.match(claimed)
    if not match:
        return None

    # Steam сам проверяет подпись (и одноразовость nonce)
    data = dict(params)
    data["openid.mode"] = "check_authentication"
    try:
        async with httpx.AsyncClient(timeout=10) as client:
            resp = await client.post(STEAM_OPENID_URL, data=data)
    except httpx.HTTPError:
        return None
    if resp.status_code != 200 or "is_valid:true" not in resp.text:
        return None
    return match.group(1)


async def fetch_profile(steam_id: str) -> tuple[str, str | None]:
    fallback = (f"user_{steam_id[-6:]}", None)
    if not settings.STEAM_API_KEY:
        return fallback
    try:
        async with httpx.AsyncClient(timeout=10) as client:
            resp = await client.get(
                "https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/",
                params={"key": settings.STEAM_API_KEY, "steamids": steam_id},
            )
        player = resp.json()["response"]["players"][0]
        return player.get("personaname", fallback[0])[:100], player.get("avatarfull")
    except (httpx.HTTPError, KeyError, IndexError, ValueError):
        return fallback


def is_valid_trade_url(url: str, steam_id: str) -> bool:
    """Формат ссылки + partner должен соответствовать steam_id пользователя."""
    match = _TRADE_URL_RE.match(url)
    if not match:
        return False
    return int(match.group(1)) == int(steam_id) - STEAM_ID64_BASE
