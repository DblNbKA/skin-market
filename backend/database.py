import os
import psycopg2
from psycopg2.extras import RealDictCursor
from dotenv import load_dotenv

load_dotenv()


def get_db():
    return psycopg2.connect(
        dbname=os.getenv("DB_NAME", "skins_market"),
        user=os.getenv("DB_USER", "postgres"),
        password=os.getenv("DB_PASSWORD"),
        host=os.getenv("DB_HOST", "localhost"),
        port=os.getenv("DB_PORT", "5432"),
    )


def upsert_user(steam_id, username, avatar_url):
    conn = get_db()
    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(
                """
                INSERT INTO users (steam_id, username, avatar_url)
                VALUES (%s, %s, %s)
                ON CONFLICT (steam_id) DO UPDATE
                SET username = EXCLUDED.username,
                    avatar_url = EXCLUDED.avatar_url
                RETURNING id, steam_id, username, avatar_url, email, trade_url, balance_uah;
                """,
                (steam_id, username, avatar_url),
            )
            user = cur.fetchone()
            conn.commit()
            return user
    finally:
        conn.close()


def get_user_by_steam_id(steam_id):
    conn = get_db()
    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(
                """
                SELECT id, steam_id, username, avatar_url, email, trade_url, balance_uah
                FROM users
                WHERE steam_id = %s;
                """,
                (steam_id,),
            )
            return cur.fetchone()
    finally:
        conn.close()


def update_user_profile(steam_id, email, trade_url):
    conn = get_db()
    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(
                """
                UPDATE users
                SET email = %s,
                    trade_url = %s
                WHERE steam_id = %s
                RETURNING id, steam_id, username, avatar_url, email, trade_url, balance_uah;
                """,
                (email.strip(), trade_url.strip(), steam_id),
            )
            updated = cur.fetchone()
            conn.commit()
            return updated
    finally:
        conn.close()

def delete_user(steam_id):
    conn = get_db()
    try:
        with conn.cursor() as cur:
            cur.execute(
                """
                DELETE FROM users
                WHERE steam_id = %s;
                """,
                (steam_id,),
            )
            conn.commit()
    finally:
        conn.close()