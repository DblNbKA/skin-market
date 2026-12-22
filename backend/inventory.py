import asyncio
import re
import httpx
from fastapi import APIRouter, Request, HTTPException

router = APIRouter()

RARITY_MAP = {
    "Consumer Grade": "rarity-consumer",
    "Industrial Grade": "rarity-industrial",
    "Mil-Spec Grade": "rarity-milspec",
    "Restricted": "rarity-restricted",
    "Classified": "rarity-classified",
    "Covert": "rarity-covert",
    "Contraband": "rarity-contraband",
}

WEAR_MAP = {
    "Factory New": "FN",
    "Minimal Wear": "MW",
    "Field-Tested": "FT",
    "Well-Worn": "WW",
    "Battle-Scarred": "BS",
}

price_cache = {}
float_cache = {}


def parse_wear(market_hash_name):
    for full_name, short_code in WEAR_MAP.items():
        if f"({full_name})" in market_hash_name:
            return short_code
    return "FN"


def parse_rarity(tags):
    for tag in tags:
        if tag.get("category") == "Rarity":
            return RARITY_MAP.get(tag.get("localized_tag_name", ""), "rarity-milspec")
    return "rarity-milspec"


def parse_weapon_and_name(market_hash_name):
    clean = market_hash_name.split(" (")[0].replace("★ ", "").replace("StatTrak™ ", "")
    if " | " in clean:
        weapon, name = clean.split(" | ", 1)
        return weapon.strip(), name.strip()
    return clean.strip(), ""


def parse_price_uah(price_str):
    if not price_str:
        return 0.0
    cleaned = re.sub(r"[^\d.,]", "", price_str).replace(" ", "").replace(",", ".")
    try:
        return float(cleaned)
    except ValueError:
        return 0.0


async def fetch_steam_price_discounted(
    client,
    market_hash_name,
    semaphore,
    discount=0.15,
):
    if market_hash_name in price_cache:
        return round(price_cache[market_hash_name] * (1 - discount))

    url = "https://steamcommunity.com/market/priceoverview/"
    params = {
        "appid": 730,
        "currency": 18,
        "market_hash_name": market_hash_name,
    }

    async with semaphore:
        try:
            resp = await client.get(url, params=params, timeout=10.0)
            if resp.status_code != 200:
                return 0
            data = resp.json()
            if not data.get("success"):
                return 0

            raw_price = data.get("lowest_price") or data.get("median_price") or ""
            steam_price = parse_price_uah(raw_price)
            if steam_price > 0:
                price_cache[market_hash_name] = steam_price
                return round(steam_price * (1 - discount))
        except Exception:
            pass
    return 0


async def fetch_item_float(
    client,
    asset_id,
    inspect_link,
    semaphore,
):
    if not inspect_link:
        return 0.0
    if asset_id in float_cache:
        return float_cache[asset_id]

    url = "https://api.csfloat.com/"
    params = {"url": inspect_link}

    async with semaphore:
        try:
            resp = await client.get(url, params=params, timeout=12.0)
            if resp.status_code != 200:
                return 0.0
            data = resp.json()
            float_val = data.get("iteminfo", {}).get("floatvalue")
            if float_val is not None:
                rounded = round(float(float_val), 4)
                float_cache[asset_id] = rounded
                return rounded
        except Exception:
            pass
    return 0.0


def build_inspect_link(desc, steam_id, asset_id):
    actions = desc.get("actions") or []
    for action in actions:
        link = action.get("link", "")
        if "csgo_econ_action_preview" in link:
            return link.replace("%owner_steamid%", steam_id).replace("%assetid%", asset_id)
    return ""


@router.get("/api/inventory")
async def get_user_inventory(request: Request):
    steam_id = request.cookies.get("steam_id")
    if not steam_id:
        raise HTTPException(status_code=401, detail="Не авторизован")

    url = f"https://steamcommunity.com/inventory/{steam_id}/730/2"
    params = {"l": "english", "count": 2000}

    async with httpx.AsyncClient(
        timeout=15.0, headers={"User-Agent": "Mozilla/5.0"}
    ) as client:
        resp = await client.get(url, params=params)

        if resp.status_code == 403:
            raise HTTPException(
                status_code=403, detail="Инвентарь Steam скрыт (сделайте его публичным)"
            )
        if resp.status_code != 200:
            raise HTTPException(
                status_code=502, detail=f"Ошибка Steam API: {resp.status_code}"
            )

        data = resp.json()
        assets = data.get("assets", [])
        descriptions = data.get("descriptions", [])

        desc_map = {
            (d["classid"], d.get("instanceid", "0")): d for d in descriptions
        }

        raw_items = []
        for asset in assets:
            key = (asset["classid"], asset.get("instanceid", "0"))
            desc = desc_map.get(key)
            if not desc or not desc.get("tradable"):
                continue

            market_name = desc.get("market_hash_name", desc.get("name", ""))
            asset_id = str(asset["assetid"])
            weapon, name = parse_weapon_and_name(market_name)
            icon_url = desc.get("icon_url", "")
            img = (
                f"https://community.cloudflare.steamstatic.com/economy/image/{icon_url}"
                if icon_url
                else ""
            )
            inspect_link = build_inspect_link(desc, steam_id, asset_id)

            raw_items.append({
                "asset_id": asset_id,
                "market_name": market_name,
                "weapon": weapon,
                "name": name or weapon,
                "wear": parse_wear(market_name),
                "rarity": parse_rarity(desc.get("tags", [])),
                "img": img,
                "inspect_link": inspect_link,
            })

        semaphore = asyncio.Semaphore(5)

        price_tasks = [
            fetch_steam_price_discounted(client, item["market_name"], semaphore, discount=0.15)
            for item in raw_items
        ]
        float_tasks = [
            fetch_item_float(client, item["asset_id"], item["inspect_link"], semaphore)
            for item in raw_items
        ]

        prices, floats = await asyncio.gather(
            asyncio.gather(*price_tasks),
            asyncio.gather(*float_tasks),
        )

    items = []
    for item, price_uah, float_val in zip(raw_items, prices, floats):
        items.append({
            "invId": int(item["asset_id"]),
            "weapon": item["weapon"],
            "name": item["name"],
            "wear": item["wear"],
            "float": float_val,
            "priceUAH": price_uah,
            "rarity": item["rarity"],
            "img": item["img"],
        })

    return {"items": items, "count": len(items)}