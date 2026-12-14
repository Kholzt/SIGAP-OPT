from __future__ import annotations

import os
import pandas as pd
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv()

DB_USER = os.getenv("DB_USER", "root")
DB_PASSWORD = os.getenv("DB_PASSWORD", "")
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "3306")
DB_NAME = os.getenv("DB_NAME", "sigap_tani")

DATABASE_URL = f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}?charset=utf8mb4"
engine = create_engine(DATABASE_URL, pool_pre_ping=True)


def test_db_connection() -> bool:
    """Memeriksa koneksi database MySQL."""
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        return True
    except Exception:
        return False


def load_serangan_df() -> pd.DataFrame:
    """Mengambil seluruh data histori serangan OPT dari MySQL."""
    query = """
        SELECT tahun, bulan, kecamatan_id, opt_id, jumlah_serangan
        FROM histori_serangan
        ORDER BY tahun ASC, bulan ASC, kecamatan_id ASC, opt_id ASC
    """
    return pd.read_sql(query, engine)


def load_cuaca_df() -> pd.DataFrame:
    """Mengambil seluruh data curah hujan dan hari hujan dari MySQL."""
    query = """
        SELECT tahun, bulan, kecamatan_id, curah_hujan, hari_hujan
        FROM curah_hujan
        ORDER BY tahun ASC, bulan ASC, kecamatan_id ASC
    """
    return pd.read_sql(query, engine)


def load_latest_serangan(kecamatan_id: int, opt_id: int, tahun: int, bulan: int) -> float:
    """Mengambil nilai luas serangan 1 bulan sebelumnya untuk inisialisasi lag awal."""
    query = text("""
        SELECT jumlah_serangan FROM histori_serangan
        WHERE kecamatan_id = :kecamatan_id AND opt_id = :opt_id
          AND tahun = :tahun AND bulan = :bulan
        LIMIT 1
    """)
    with engine.connect() as conn:
        row = conn.execute(
            query,
            {
                "kecamatan_id": kecamatan_id,
                "opt_id": opt_id,
                "tahun": tahun,
                "bulan": bulan,
            },
        ).fetchone()
    return float(row[0]) if row else 0.0


def load_master_ids() -> tuple[list[int], list[int]]:
    """Mengambil daftar ID kecamatan dan OPT dari master tabel (atau histori jika master kosong)."""
    with engine.connect() as conn:
        kec_rows = conn.execute(text("SELECT id FROM kecamatan ORDER BY id ASC")).fetchall()
        opt_rows = conn.execute(text("SELECT id FROM opt ORDER BY id ASC")).fetchall()
    return [int(r[0]) for r in kec_rows], [int(r[0]) for r in opt_rows]


def load_latest_serangan_map(tahun: int, bulan: int) -> dict[tuple[int, int], float]:
    """Mengambil map (kecamatan_id, opt_id) -> jumlah_serangan pada bulan tertentu dalam 1 query."""
    query = text("""
        SELECT kecamatan_id, opt_id, SUM(jumlah_serangan) AS total
        FROM histori_serangan
        WHERE tahun = :tahun AND bulan = :bulan
        GROUP BY kecamatan_id, opt_id
    """)
    with engine.connect() as conn:
        rows = conn.execute(query, {"tahun": tahun, "bulan": bulan}).fetchall()
    return {(int(r[0]), int(r[1])): float(r[2] or 0.0) for r in rows}


def load_latest_cuaca_map(tahun: int, bulan: int) -> dict[int, tuple[float, float]]:
    """Mengambil map kecamatan_id -> (curah_hujan, hari_hujan) pada bulan tertentu dalam 1 query."""
    query = text("""
        SELECT kecamatan_id, AVG(curah_hujan) AS ch, AVG(hari_hujan) AS hh
        FROM curah_hujan
        WHERE tahun = :tahun AND bulan = :bulan
        GROUP BY kecamatan_id
    """)
    with engine.connect() as conn:
        rows = conn.execute(query, {"tahun": tahun, "bulan": bulan}).fetchall()
    return {int(r[0]): (float(r[1] or 0.0), float(r[2] or 0.0)) for r in rows}

