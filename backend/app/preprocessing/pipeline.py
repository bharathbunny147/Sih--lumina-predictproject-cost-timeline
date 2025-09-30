from typing import Any, Dict
from pydantic import BaseModel


def preprocess_payload(payload: BaseModel) -> Dict[str, Any]:
    data = payload.dict()
    features: Dict[str, Any] = {}
    features["planned_cost"] = float(data.get("planned_cost") or 0.0)
    features["terrain_type"] = (data.get("terrain_type") or "unknown")
    weather = data.get("weather_features") or {}
    features["avg_rainfall_mm"] = float(weather.get("avg_rainfall_mm") or 0.0)
    features["monsoon_overlap"] = 1.0 if weather.get("monsoon_overlap") else 0.0
    return features


def apply_scenario_changes(payload: BaseModel) -> BaseModel:
    data = payload.dict()
    for change in data.get("scenario_changes", []):
        key = change.get("change")
        new_value = change.get("new_value")
        data[key] = new_value
    payload.__dict__.update(data)
    return payload


