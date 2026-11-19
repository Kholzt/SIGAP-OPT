import os
import sys

# Tambahkan direktori apps/ml ke sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.src.models.opt_models import CurahHujan
from app.src.services.opt_service import OptService


def test_curah_hujan_model_definition():
    assert hasattr(CurahHujan, "__tablename__")
    assert CurahHujan.__tablename__ == "curah_hujan"
    assert hasattr(CurahHujan, "curah_hujan")
    assert hasattr(CurahHujan, "hari_hujan")


def test_opt_service_has_get_curah_hujan():
    # Verifikasi metode get_curah_hujan tersedia pada kelas OptService
    assert hasattr(OptService, "get_curah_hujan")
