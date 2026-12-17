import os
import httpx
from dotenv import load_dotenv

load_dotenv()

STEAM_API_KEY = os.getenv("STEAM_API_KEY", "")


def get_steam_profile(steam_id: str) -> dict:
    if not STEAM_API_KEY:
        raise ValueError("Не задан STEAM_API_KEY в файле .env")

    url = "https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/"
    params = {
        "key": STEAM_API_KEY,
        "steamids": steam_id,
    }

    with httpx.Client(timeout=10.0) as client:
        response = client.get(url, params=params)
        response.raise_for_status()
        data = response.json()

    players = data.get("response", {}).get("players", [])
    if not players:
        raise ValueError(f"Пользователь с SteamID {steam_id} не найден")

    player = players[0]
    return {
        "steam_id": steam_id,
        "username": player.get("personaname", ""),
        "avatar_url": player.get("avatarfull", ""),
    }


if __name__ == "__main__":
    test_steam_id = "76561198012345678"
    profile = get_steam_profile(test_steam_id)
    print("Никнейм:", profile["username"])
    print("Аватарка:", profile["avatar_url"])