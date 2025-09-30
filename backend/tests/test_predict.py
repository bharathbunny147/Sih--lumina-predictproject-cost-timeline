import json
from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_health():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json().get("status") == "ok"


def test_predict_required_keys():
    payload = {
        "project_id": "P1001",
        "project_type": "substation",
        "planned_start": "2024-08-01",
        "planned_end": "2025-04-30",
        "planned_cost": 120000000,
        "vendor_id": "V100",
        "terrain_type": "flat",
        "weather_features": {"avg_rainfall_mm": 250, "monsoon_overlap": True},
        "material_cost_index": {"steel": 1.08, "copper": 1.05},
    }

    r = client.post("/predict", json=payload)
    assert r.status_code == 200
    data = r.json()
    for key in [
        "project_id",
        "prob_delay",
        "expected_days_overrun",
        "expected_cost_variance",
        "top_risk_features",
        "explainability",
        "model_version",
        "timestamp",
    ]:
        assert key in data


