

import pandas as pd
import numpy as np
import pickle
import json
from typing import Dict, Any, List, Tuple
from datetime import datetime, timedelta
import warnings
warnings.filterwarnings('ignore')

class PowerGridProjectPredictor:
    def __init__(self, model_dir: str = "models"):
        self.model_dir = model_dir
        self.models = {}
        self.feature_encoder = {}
        self.scalers = {}
        self.load_models_and_artifacts()
    def load_models_and_artifacts(self):
        try:
            with open(f'{self.model_dir}/delay_classifier.pkl', 'rb') as f:
                self.models['delay_classifier'] = pickle.load(f)
            with open(f'{self.model_dir}/cost_overrun_regressor.pkl', 'rb') as f:
                self.models['cost_regressor'] = pickle.load(f)
            with open(f'{self.model_dir}/timeline_regressor.pkl', 'rb') as f:
                self.models['timeline_regressor'] = pickle.load(f)
            with open(f'{self.model_dir}/feature_encoder.pkl', 'rb') as f:
                self.feature_encoder = pickle.load(f)
            with open(f'{self.model_dir}/scalers.pkl', 'rb') as f:
                self.scalers = pickle.load(f)
            with open(f'{self.model_dir}/feature_columns.pkl', 'rb') as f:
                self.feature_columns = pickle.load(f)
        except FileNotFoundError:
            print("Model files not found. Initializing with training capability.")
            self._train_fallback_models()
    def _train_fallback_models(self):
        from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
        from sklearn.preprocessing import LabelEncoder, StandardScaler
        from sklearn.multioutput import MultiOutputRegressor
        np.random.seed(42)
        n_samples = 1000
        synthetic_data = self._generate_synthetic_training_data(n_samples)
        X, y_delay, y_cost, y_timeline = self._prepare_training_data(synthetic_data)
        self.models['delay_classifier'] = RandomForestClassifier(n_estimators=100, random_state=42)
        self.models['delay_classifier'].fit(X, y_delay)
        self.models['cost_regressor'] = RandomForestRegressor(n_estimators=100, random_state=42)
        self.models['cost_regressor'].fit(X, y_cost)
        self.models['timeline_regressor'] = RandomForestRegressor(n_estimators=100, random_state=42)
        self.models['timeline_regressor'].fit(X, y_timeline)
        self.feature_columns = list(X.columns)
    def _generate_synthetic_training_data(self, n_samples: int) -> pd.DataFrame:
        data = {
            'project_type': np.random.choice(['substation', 'overhead_line', 'underground_cable'], n_samples),
            'terrain_type': np.random.choice(['plain', 'hilly', 'forest', 'desert', 'coastal'], n_samples),
            'project_complexity': np.random.choice(['low', 'medium', 'high'], n_samples, p=[0.3, 0.5, 0.2]),
            'region': np.random.choice(['north', 'south', 'east', 'west', 'northeast'], n_samples),
            'monsoon_impact': np.random.choice([0, 1], n_samples, p=[0.6, 0.4]),
            'avg_rainfall_mm': np.random.gamma(2, 50, n_samples),
            'temperature_variation': np.random.normal(25, 10, n_samples),
            'material_cost_variance': np.random.normal(0, 0.15, n_samples),
            'labor_availability_index': np.random.uniform(0.5, 1.0, n_samples),
            'regulatory_delay_risk': np.random.choice([0, 1], n_samples, p=[0.7, 0.3]),
            'land_acquisition_status': np.random.choice(['completed', 'in_progress', 'pending'], n_samples),
            'vendor_performance_score': np.random.uniform(0.6, 1.0, n_samples),
            'supply_chain_risk_index': np.random.uniform(0.1, 0.9, n_samples),
            'skilled_manpower_availability': np.random.choice(['high', 'medium', 'low'], n_samples),
            'historical_delay_pattern': np.random.exponential(0.3, n_samples),
            'project_scale_factor': np.random.lognormal(0, 0.5, n_samples),
            'technology_novelty': np.random.choice(['proven', 'moderate', 'new'], n_samples),
        }
        df = pd.DataFrame(data)
        df['delay_occurred'] = self._calculate_delay_risk(df)
        df['cost_overrun_percentage'] = self._calculate_cost_overrun(df)
        df['timeline_overrun_days'] = self._calculate_timeline_overrun(df)
        return df
    def _calculate_delay_risk(self, df: pd.DataFrame) -> np.ndarray:
        delay_risk = (
            (df['project_complexity'] == 'high') * 0.3 +
            (df['terrain_type'] == 'hilly') * 0.2 +
            (df['terrain_type'] == 'forest') * 0.25 +
            df['monsoon_impact'] * 0.15 +
            (df['land_acquisition_status'] == 'pending') * 0.3 +
            (df['regulatory_delay_risk'] == 1) * 0.25 +
            (df['supply_chain_risk_index'] > 0.7) * 0.2 +
            (df['skilled_manpower_availability'] == 'low') * 0.15 +
            np.random.normal(0, 0.1, len(df))
        )
        return (delay_risk > 0.5).astype(int)
    def _calculate_cost_overrun(self, df: pd.DataFrame) -> np.ndarray:
        cost_overrun = (
            (df['project_complexity'] == 'high') * 15 +
            (df['terrain_type'] == 'hilly') * 8 +
            (df['terrain_type'] == 'forest') * 12 +
            df['material_cost_variance'] * 20 +
            (df['supply_chain_risk_index'] > 0.7) * 10 +
            (1 - df['vendor_performance_score']) * 25 +
            (df['technology_novelty'] == 'new') * 18 +
            np.random.normal(0, 5, len(df))
        )
        return np.maximum(0, cost_overrun)
    def _calculate_timeline_overrun(self, df: pd.DataFrame) -> np.ndarray:
        timeline_overrun = (
            (df['project_complexity'] == 'high') * 45 +
            (df['terrain_type'] == 'hilly') * 30 +
            (df['terrain_type'] == 'forest') * 35 +
            df['monsoon_impact'] * 25 +
            (df['land_acquisition_status'] == 'pending') * 60 +
            (df['regulatory_delay_risk'] == 1) * 45 +
            (df['labor_availability_index'] < 0.7) * 20 +
            df['historical_delay_pattern'] * 50 +
            np.random.normal(0, 10, len(df))
        )
        return np.maximum(0, timeline_overrun)
    def _prepare_training_data(self, df: pd.DataFrame) -> Tuple[pd.DataFrame, np.ndarray, np.ndarray, np.ndarray]:
        categorical_columns = ['project_type', 'terrain_type', 'project_complexity', 'region', 
                              'land_acquisition_status', 'skilled_manpower_availability', 'technology_novelty']
        X_encoded = pd.get_dummies(df[categorical_columns], prefix=categorical_columns)
        numerical_columns = ['avg_rainfall_mm', 'temperature_variation', 'material_cost_variance',
                           'labor_availability_index', 'vendor_performance_score', 
                           'supply_chain_risk_index', 'historical_delay_pattern', 'project_scale_factor']
        X_numerical = df[numerical_columns]
        binary_columns = ['monsoon_impact', 'regulatory_delay_risk']
        X_binary = df[binary_columns]
        X = pd.concat([X_encoded, X_numerical, X_binary], axis=1)
        y_delay = df['delay_occurred'].values
        y_cost = df['cost_overrun_percentage'].values
        y_timeline = df['timeline_overrun_days'].values
        return X, y_delay, y_cost, y_timeline
    def preprocess_features(self, features: Dict[str, Any]) -> pd.DataFrame:
        processed_features = {}
        categorical_mapping = {
            'project_type': ['substation', 'overhead_line', 'underground_cable'],
            'terrain_type': ['plain', 'hilly', 'forest', 'desert', 'coastal'],
            'project_complexity': ['low', 'medium', 'high'],
            'region': ['north', 'south', 'east', 'west', 'northeast'],
            'land_acquisition_status': ['completed', 'in_progress', 'pending'],
            'skilled_manpower_availability': ['high', 'medium', 'low'],
            'technology_novelty': ['proven', 'moderate', 'new']
        }
        for cat_col, possible_values in categorical_mapping.items():
            for value in possible_values:
                col_name = f"{cat_col}_{value}"
                processed_features[col_name] = 1 if features.get(cat_col) == value else 0
        numerical_columns = [
            'avg_rainfall_mm', 'temperature_variation', 'material_cost_variance',
            'labor_availability_index', 'vendor_performance_score', 
            'supply_chain_risk_index', 'historical_delay_pattern', 'project_scale_factor'
        ]
        for num_col in numerical_columns:
            processed_features[num_col] = float(features.get(num_col, 0.0))
        binary_columns = ['monsoon_impact', 'regulatory_delay_risk']
        for bin_col in binary_columns:
            processed_features[bin_col] = 1 if features.get(bin_col, False) else 0
        for expected_col in self.feature_columns:
            if expected_col not in processed_features:
                processed_features[expected_col] = 0
        X = pd.DataFrame([processed_features])[self.feature_columns]
        return X
    def predict(self, features: Dict[str, Any]) -> Dict[str, Any]:
        try:
            X = self.preprocess_features(features)
            delay_prob = self.models['delay_classifier'].predict_proba(X)[0, 1]
            cost_overrun = self.models['cost_regressor'].predict(X)[0]
            timeline_overrun = self.models['timeline_regressor'].predict(X)[0]
            risk_hotspots = self._identify_risk_hotspots(features, delay_prob, cost_overrun, timeline_overrun)
            recommendations = self._generate_recommendations(features, risk_hotspots)
            return {
                'delay_probability': float(delay_prob),
                'cost_overrun_percentage': float(cost_overrun),
                'timeline_overrun_days': float(timeline_overrun),
                'risk_level': self._assess_risk_level(delay_prob, cost_overrun, timeline_overrun),
                'risk_hotspots': risk_hotspots,
                'recommendations': recommendations,
                'confidence_score': self._calculate_confidence(X),
                'timestamp': datetime.now().isoformat()
            }
        except Exception as e:
            print(f"Prediction error: {e}")
            return self._get_fallback_prediction(features)
    def _identify_risk_hotspots(self, features: Dict[str, Any], delay_prob: float, 
                               cost_overrun: float, timeline_overrun: float) -> List[Dict[str, Any]]:
        hotspots = []
        terrain_risk_factors = {
            'hilly': {'delay_impact': 0.2, 'cost_impact': 8, 'timeline_impact': 30},
            'forest': {'delay_impact': 0.25, 'cost_impact': 12, 'timeline_impact': 35},
            'desert': {'delay_impact': 0.15, 'cost_impact': 6, 'timeline_impact': 20},
            'coastal': {'delay_impact': 0.1, 'cost_impact': 5, 'timeline_impact': 15}
        }
        current_terrain = features.get('terrain_type', 'plain')
        if current_terrain in terrain_risk_factors:
            risk = terrain_risk_factors[current_terrain]
            hotspots.append({
                'factor': f'{current_terrain.title()} Terrain',
                'severity': 'High' if current_terrain in ['hilly', 'forest'] else 'Medium',
                'impact': f"Increases delay risk by {risk['delay_impact']*100:.1f}%, cost by {risk['cost_impact']}%, timeline by {risk['timeline_impact']} days"
            })
        if features.get('regulatory_delay_risk'):
            hotspots.append({
                'factor': 'Regulatory Approvals',
                'severity': 'High',
                'impact': 'Potential delays in permits and clearances'
            })
        if features.get('monsoon_impact') and features.get('avg_rainfall_mm', 0) > 100:
            hotspots.append({
                'factor': 'Monsoon Season',
                'severity': 'Medium',
                'impact': f"Rainfall of {features['avg_rainfall_mm']:.1f}mm may cause work stoppages"
            })
        if features.get('supply_chain_risk_index', 0) > 0.7:
            hotspots.append({
                'factor': 'Supply Chain Disruptions',
                'severity': 'High',
                'impact': 'Material availability and logistics may be affected'
            })
        if features.get('skilled_manpower_availability') == 'low':
            hotspots.append({
                'factor': 'Skilled Labor Shortage',
                'severity': 'Medium',
                'impact': 'Potential productivity loss and quality issues'
            })
        return hotspots
    def _generate_recommendations(self, features: Dict[str, Any], risk_hotspots: List[Dict]) -> List[str]:
        recommendations = []
        if any(hotspot['severity'] == 'High' for hotspot in risk_hotspots):
            recommendations.extend([
                "Implement accelerated project monitoring with weekly reviews",
                "Establish contingency plans for high-risk factors",
                "Allocate additional buffer resources and budget",
                "Engage with regulatory authorities proactively"
            ])
        terrain = features.get('terrain_type')
        if terrain == 'hilly':
            recommendations.append("Plan for specialized equipment and experienced hill construction teams")
        elif terrain == 'forest':
            recommendations.append("Coordinate with forest department and plan for environmental clearances well in advance")
        if features.get('monsoon_impact'):
            recommendations.extend([
                "Schedule critical outdoor work outside monsoon months",
                "Establish proper drainage and flood protection measures",
                "Secure construction materials against weather damage"
            ])
        if features.get('supply_chain_risk_index', 0) > 0.7:
            recommendations.extend([
                "Diversify vendor base and establish backup suppliers",
                "Maintain higher inventory levels for critical materials",
                "Implement real-time supply chain monitoring"
            ])
        recommendations.extend([
            "Implement digital project monitoring dashboard",
            "Conduct regular risk assessment workshops",
            "Establish clear communication channels with all stakeholders"
        ])
        return recommendations[:6]
    def _assess_risk_level(self, delay_prob: float, cost_overrun: float, timeline_overrun: float) -> str:
        risk_score = (delay_prob * 0.4 + 
                     min(1.0, cost_overrun / 50) * 0.3 + 
                     min(1.0, timeline_overrun / 100) * 0.3)
        if risk_score > 0.7:
            return "CRITICAL"
        elif risk_score > 0.5:
            return "HIGH"
        elif risk_score > 0.3:
            return "MEDIUM"
        else:
            return "LOW"
    def _calculate_confidence(self, X: pd.DataFrame) -> float:
        base_confidence = 0.85
        missing_data_penalty = 0.0
        if X.isnull().any().any():
            missing_data_penalty = 0.1
        return max(0.5, base_confidence - missing_data_penalty)
    def _get_fallback_prediction(self, features: Dict[str, Any]) -> Dict[str, Any]:
        return {
            'delay_probability': 0.5,
            'cost_overrun_percentage': 15.0,
            'timeline_overrun_days': 45.0,
            'risk_level': 'MEDIUM',
            'risk_hotspots': [{'factor': 'System Fallback', 'severity': 'Medium', 'impact': 'Using conservative estimates'}],
            'recommendations': ['Verify input data quality', 'Consult domain experts', 'Review historical similar projects'],
            'confidence_score': 0.6,
            'timestamp': datetime.now().isoformat(),
            'note': 'Fallback prediction used due to system limitations'
        }

# Model initialization
_predictor = PowerGridProjectPredictor()

def get_models() -> Dict[str, Any]:
    return {
        "predictor": _predictor,
        "version": "v1.0.0-powergrid",
        "capabilities": [
            "delay_probability_prediction",
            "cost_overrun_estimation", 
            "timeline_overrun_prediction",
            "risk_hotspot_identification",
            "actionable_recommendations"
        ]
    }

def predict_project_risk(features: Dict[str, Any]) -> Dict[str, Any]:
    return _predictor.predict(features)


