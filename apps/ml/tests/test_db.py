import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from src import db


def test_db_helpers_exist():
    assert callable(db.test_db_connection)
    assert callable(db.load_serangan_df)
    assert callable(db.load_cuaca_df)
    assert callable(db.load_latest_serangan)
