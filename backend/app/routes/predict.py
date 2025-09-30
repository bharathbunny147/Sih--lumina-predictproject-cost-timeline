from fastapi import APIRouter, Depends
from datetime import datetime, timezone
from typing import Dict, Any

from ..schemas.predict import PredictRequest, PredictResponse, WhatIfRequest, WhatIfResponse
from ..ml_model.model_loader import get_models
from ..preprocessing.pipeline import preprocess_payload, apply_scenario_changes
from ..utils.auth import get_auth_dependency


router = APIRouter()


@router.post("/predict", response_model=PredictResponse)
def predict_endpoint(payload: PredictRequest, _auth: Any = Depends(get_auth_dependency())):
    models = get_models()
    features = preprocess_payload(payload)
    predictor = models["predictor"]
    result = predictor.predict(features)

    response = PredictResponse(
        project_id=payload.project_id,
        prob_delay=result.get("delay_probability", 0.0),
        expected_days_overrun=result.get("timeline_overrun_days", 0.0),
        expected_cost_variance=result.get("cost_overrun_percentage", 0.0),
        top_risk_features=result.get("risk_hotspots", []),
        explainability={
            "recommendations": result.get("recommendations", []),
            "risk_level": result.get("risk_level", ""),
            "confidence_score": result.get("confidence_score", 0.0),
            "analysis_report": {
                "Project Information": {
                    "Project ID": payload.project_id,
                    "Project Type": payload.project_type,
                    "Planned Start": payload.planned_start,
                    "Planned End": payload.planned_end,
                    "Planned Cost": payload.planned_cost,
                    "Terrain Type": payload.terrain_type,
                    "Vendor ID": payload.vendor_id,
                },
                "Risk Analysis": {
                    "Delay Probability": result.get("delay_probability", 0.0),
                    "Expected Days Overrun": result.get("timeline_overrun_days", 0.0),
                    "Expected Cost Variance": result.get("cost_overrun_percentage", 0.0),
                    "Risk Level": result.get("risk_level", ""),
                    "Confidence Score": result.get("confidence_score", 0.0),
                },
                "Top Risk Factors": result.get("risk_hotspots", []),
                "Recommendations": result.get("recommendations", []),
                "Model Version": models["version"],
                "Timestamp": datetime.now(timezone.utc).isoformat(),
            }
        },
        model_version=models["version"],
        timestamp=datetime.now(timezone.utc).isoformat(),
    )
    return response


@router.post("/what-if", response_model=WhatIfResponse)
def what_if_endpoint(payload: WhatIfRequest, _auth: Any = Depends(get_auth_dependency())):
    models = get_models()
    base_features = preprocess_payload(payload)

    base_prob = float(models["classifier"].predict_proba(base_features))
    base_days = float(models["regressor_days"].predict(base_features))
    base_cost = float(models["regressor_cost"].predict(base_features))

    changed_payload = apply_scenario_changes(payload)
    new_features = preprocess_payload(changed_payload)

    new_prob = float(models["classifier"].predict_proba(new_features))
    new_days = float(models["regressor_days"].predict(new_features))
    new_cost = float(models["regressor_cost"].predict(new_features))

    shap_values = models["explainer"].explain(new_features)
    top_risk_features = [
        {"feature": k, "impact": abs(v)} for k, v in sorted(shap_values.items(), key=lambda x: abs(x[1]), reverse=True)[:3]
    ]

    return WhatIfResponse(
        project_id=payload.project_id,
        prob_delay=new_prob,
        expected_days_overrun=new_days,
        expected_cost_variance=new_cost,
        top_risk_features=top_risk_features,
        explainability={
            "shap_values": shap_values,
            "global_importance": list(shap_values.keys()),
        },
        model_version=models["version"],
        timestamp=datetime.now(timezone.utc).isoformat(),
        delta_expected_days_overrun=float(new_days - base_days),
        delta_expected_cost_variance=float(new_cost - base_cost),
    )


