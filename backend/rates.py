import time
import httpx
from fastapi import APIRouter

router = APIRouter()

NBU_URL = "https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json"
CACHE_TTL_SECONDS = 3600

_rates_cache = {
    "updated_at": 0.0,
    "USD": 45.23,
    "EUR": 48.43,
}


@router.get("/api/rates")
async def get_exchange_rates():
    now = time.time()

    if now - _rates_cache["updated_at"] > CACHE_TTL_SECONDS:
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                resp = await client.get(NBU_URL)
                resp.raise_for_status()
                data = resp.json()

            usd = next((r["rate"] for r in data if r.get("cc") == "USD"), None)
            eur = next((r["rate"] for r in data if r.get("cc") == "EUR"), None)

            if usd and usd > 0:
                _rates_cache["USD"] = round(float(usd), 4)
            if eur and eur > 0:
                _rates_cache["EUR"] = round(float(eur), 4)
            _rates_cache["updated_at"] = now
        except Exception:
            pass

    usd_rate = _rates_cache["USD"]
    eur_rate = _rates_cache["EUR"]

    return {
        "UAH": 1.0,
        "USD": usd_rate,
        "EUR": eur_rate,
        "multipliers": {
            "UAH": 1.0,
            "USD": 1.0 / usd_rate if usd_rate else 0.024,
            "EUR": 1.0 / eur_rate if eur_rate else 0.022,
        },
    }