import psycopg2

conn = psycopg2.connect(
    dbname="skins_market",
    user="postgres",
    password="9786",
    host="localhost",
    port="5432"
)

try:
    with conn.cursor() as cur:
        cur.execute(
            """
            INSERT INTO users (steam_id, username, email, balance_uah)
            VALUES (%s, %s, %s, %s)
            ON CONFLICT (steam_id) DO NOTHING
            RETURNING id, username;
            """,
            ("76561198012345678", "TestUser_UA", "test@fox-skins.ua", 1000.00)
        )
        new_user = cur.fetchone()
        conn.commit()

        if new_user:
            print(f"Пользователь добавлен! ID: {new_user[0]}, Ник: {new_user[1]}")
        else:
            print("Пользователь с таким steam_id уже существует.")
finally:
    conn.close()