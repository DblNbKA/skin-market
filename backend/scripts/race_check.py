"""Проверка защиты от двойной покупки: два пользователя жмут «Купить» одновременно.
python scripts/race_check.py <item_id> <token_user1> <token_user2> [base_url]
Ожидание: ровно один ответ 200, второй 409.
"""
import asyncio
import sys

import httpx


async def main() -> None:
    item_id, t1, t2 = sys.argv[1:4]
    base = sys.argv[4] if len(sys.argv) > 4 else "http://localhost:8000"
    async with httpx.AsyncClient(base_url=base, timeout=30) as c:
        r = await asyncio.gather(
            c.post(f"/items/{item_id}/buy", headers={"Authorization": f"Bearer {t1}"}),
            c.post(f"/items/{item_id}/buy", headers={"Authorization": f"Bearer {t2}"}),
        )
    codes = sorted(x.status_code for x in r)
    print(codes, [x.json().get("detail") or x.json().get("message") for x in r])
    assert codes == [200, 409], "Гонка данных!"
    print("OK: защита от двойной покупки работает")


asyncio.run(main())
