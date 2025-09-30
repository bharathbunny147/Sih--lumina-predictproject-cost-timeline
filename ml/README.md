# PowerPredict ML Training

This directory contains the ML training pipeline for PowerPredict.

## Quick Start

1. Install dependencies:
```bash
cd powerpredict/ml
pip install -r requirements.txt
```

2. Run the training notebook:
```bash
jupyter notebook notebooks/powerpredict_training.ipynb
```

## What's Included

- **Training Notebook**: Complete ML pipeline with XGBoost/LightGBM models
- **Feature Engineering**: Advanced feature creation for power grid projects
- **SHAP Analysis**: Model explainability and feature importance
- **Model Evaluation**: Comprehensive validation and performance metrics
- **Model Saving**: MLflow integration and model versioning

## Models Trained

1. **Delay Classifier**: XGBoost binary classifier for delay probability
2. **Days Regressor**: LightGBM regressor for days overrun prediction  
3. **Cost Regressor**: XGBoost regressor for cost variance prediction

## Key Features

- Synthetic data generation for 1000+ power grid projects
- Advanced feature engineering (weather, terrain, permits, vendor reliability)
- SHAP explainability for model interpretability
- Business impact analysis and risk stratification
- Model versioning and deployment preparation

## Output

- Trained models saved to `../models/` directory
- Model metadata and performance metrics
- Updated backend model loader for deployment
- SHAP explainers for real-time explainability

## Next Steps

After training, models are automatically saved and the backend model loader is updated. Deploy the backend API to serve predictions.
