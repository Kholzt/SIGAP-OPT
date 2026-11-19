import os
import sys
import pandas as pd

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.core.climatology import ClimatologyEngine


def test_climatology_baseline_calculation():
    df_cuaca = pd.DataFrame(
        [
            {"tahun": 2020, "bulan": 1, "kecamatan_id": 1, "curah_hujan": 100.0, "hari_hujan": 10},
            {"tahun": 2021, "bulan": 1, "kecamatan_id": 1, "curah_hujan": 200.0, "hari_hujan": 20},
            {"tahun": 2020, "bulan": 2, "kecamatan_id": 1, "curah_hujan": 50.0, "hari_hujan": 5},
        ]
    )
    engine = ClimatologyEngine()
    engine.fit(df_cuaca)

    ch, hh = engine.get_weather_for(kecamatan_id=1, bulan=1)
    assert ch == 150.0
    assert hh == 15.0

    ch2, hh2 = engine.get_weather_for(kecamatan_id=1, bulan=2)
    assert ch2 == 50.0
    assert hh2 == 5.0


def test_climatology_fallback_when_unknown():
    engine = ClimatologyEngine()
    engine.fit(pd.DataFrame())
    ch, hh = engine.get_weather_for(kecamatan_id=99, bulan=12)
    assert ch == 0.0
    assert hh == 0.0
