from pydantic import BaseModel, Field
from typing import Optional, Dict, Any, List


class Permit(BaseModel):
    permit_type: str
    applied_on: Optional[str] = None
    granted_on: Optional[Optional[str]] = Field(default=None)


class PredictRequest(BaseModel):
    project_id: str
    project_type: Optional[str] = None
    planned_start: Optional[str] = None
    planned_end: Optional[str] = None
    planned_cost: Optional[float] = None
    vendor_id: Optional[str] = None
    terrain_type: Optional[str] = None
    permits: Optional[List[Permit]] = None
    material_cost_index: Optional[Dict[str, float]] = None
    weather_features: Optional[Dict[str, Any]] = None


class PredictResponse(BaseModel):
    project_id: str
    prob_delay: float
    expected_days_overrun: float
    expected_cost_variance: float
    top_risk_features: List[Dict[str, Any]]
    explainability: Dict[str, Any]
    model_version: str
    timestamp: str


class WhatIfRequest(PredictRequest):
    scenario_changes: List[Dict[str, Any]]


class WhatIfResponse(PredictResponse):
    delta_expected_days_overrun: float
    delta_expected_cost_variance: float


