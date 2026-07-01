import numpy as np
import pickle
import os
from sklearn.linear_model import SGDClassifier
from sklearn.preprocessing import StandardScaler
from datetime import datetime, timedelta
import random

class FraudDetectionModel:
    def __init__(self, model_path='fraud_model.pkl'):
        self.model_path = model_path
        self.scaler = StandardScaler()
        self.model = None
        self.feature_names = ['amount', 'time_of_day', 'merchant_category', 'location_risk']
        self.initialized = False
        
        # Try to load existing model
        if os.path.exists(model_path):
            self.load_model()
        else:
            self.initialize_model()
    
    def initialize_model(self):
        """Initialize model with synthetic training data"""
        # Create synthetic training data (100-200 samples)
        X_train = self._generate_synthetic_data(150)
        y_train = self._generate_synthetic_labels(X_train)
        
        # Initialize scaler
        self.scaler.fit(X_train)
        X_scaled = self.scaler.transform(X_train)
        
        # Initialize SGDClassifier
        self.model = SGDClassifier(
            loss='log_loss',  # logistic regression
            max_iter=1000,
            warm_start=True,
            random_state=42,
            verbose=0
        )
        
        # Train on initial data
        self.model.fit(X_scaled, y_train)
        self.initialized = True
        self.save_model()
    
    def _generate_synthetic_data(self, n_samples):
        """Generate synthetic transaction data"""
        data = []
        for _ in range(n_samples):
            # amount: 100-50000
            amount = np.random.uniform(100, 50000)
            
            # time_of_day: 0-23 (hour)
            time_of_day = np.random.uniform(0, 23)
            
            # merchant_category: 0-10 (category risk level)
            merchant_category = np.random.uniform(0, 10)
            
            # location_risk: 0-1 (0=low risk, 1=high risk)
            location_risk = np.random.uniform(0, 1)
            
            data.append([amount, time_of_day, merchant_category, location_risk])
        
        return np.array(data)
    
    def _generate_synthetic_labels(self, X):
        """Generate labels based on heuristics"""
        labels = []
        for row in X:
            amount, time_of_day, merchant_category, location_risk = row
            
            # Fraud heuristics
            fraud_score = 0
            
            # High amount transactions at night are suspicious
            if amount > 30000 and (time_of_day < 6 or time_of_day > 22):
                fraud_score += 0.4
            
            # High merchant risk + high location risk
            if merchant_category > 7 and location_risk > 0.7:
                fraud_score += 0.3
            
            # Large amount alone
            if amount > 40000:
                fraud_score += 0.2
            
            # High location risk
            if location_risk > 0.8:
                fraud_score += 0.1
            
            # Classify as fraud if score > 0.5
            label = 1 if fraud_score > 0.5 else 0
            labels.append(label)
        
        return np.array(labels)
    
    def predict(self, transaction_data):
        """
        Predict fraud for a transaction
        Args:
            transaction_data: dict with keys ['amount', 'time_of_day', 'merchant_category', 'location_risk']
        
        Returns:
            dict with 'fraud_probability', 'is_fraud', 'confidence'
        """
        try:
            # Prepare features in correct order
            features = np.array([[
                float(transaction_data['amount']),
                float(transaction_data['time_of_day']),
                float(transaction_data['merchant_category']),
                float(transaction_data['location_risk'])
            ]])
            
            # Scale features
            features_scaled = self.scaler.transform(features)
            
            # Get prediction and probability
            prediction = self.model.predict(features_scaled)[0]
            probabilities = self.model.predict_proba(features_scaled)[0]
            
            # Get fraud probability (class 1)
            fraud_probability = float(probabilities[1])
            
            return {
                'fraud_probability': fraud_probability,
                'is_fraud': int(prediction),
                'confidence': max(fraud_probability, 1 - fraud_probability)
            }
        except Exception as e:
            print(f"Error in prediction: {e}")
            return {
                'fraud_probability': 0.5,
                'is_fraud': 0,
                'confidence': 0.5,
                'error': str(e)
            }
    
    def partial_fit(self, transaction_data, correct_label):
        """
        Retrain model with new feedback using partialfit
        Args:
            transaction_data: dict with transaction features
            correct_label: 0 (not fraud) or 1 (fraud)
        """
        try:
            # Prepare features
            features = np.array([[
                float(transaction_data['amount']),
                float(transaction_data['time_of_day']),
                float(transaction_data['merchant_category']),
                float(transaction_data['location_risk'])
            ]])
            
            # Scale features
            features_scaled = self.scaler.transform(features)
            
            # Update model with new data (partialfit allows incremental learning)
            self.model.partial_fit(features_scaled, [correct_label], classes=[0, 1])
            
            # Save updated model
            self.save_model()
            
            return {'status': 'Model retrained successfully'}
        except Exception as e:
            print(f"Error in retraining: {e}")
            return {'error': str(e)}
    
    def get_sample_transactions(self, n_samples=5):
        """Generate sample transactions for demo"""
        samples = []
        X_samples = self._generate_synthetic_data(n_samples)
        
        for features in X_samples:
            transaction_data = {
                'amount': round(features[0], 2),
                'time_of_day': int(features[1]),
                'merchant_category': int(features[2]),
                'location_risk': round(features[3], 2)
            }
            
            # Get prediction for this transaction
            prediction = self.predict(transaction_data)
            
            samples.append({
                'id': f"TXN{random.randint(100000, 999999)}",
                'amount': transaction_data['amount'],
                'time_of_day': transaction_data['time_of_day'],
                'merchant_category': transaction_data['merchant_category'],
                'location_risk': transaction_data['location_risk'],
                'fraud_probability': prediction['fraud_probability'],
                'is_fraud': prediction['is_fraud'],
                'confidence': prediction['confidence']
            })
        
        return samples
    
    def save_model(self):
        """Save model and scaler to disk"""
        try:
            with open(self.model_path, 'wb') as f:
                pickle.dump({
                    'model': self.model,
                    'scaler': self.scaler,
                    'feature_names': self.feature_names
                }, f)
        except Exception as e:
            print(f"Error saving model: {e}")
    
    def load_model(self):
        """Load model and scaler from disk"""
        try:
            with open(self.model_path, 'rb') as f:
                data = pickle.load(f)
                self.model = data['model']
                self.scaler = data['scaler']
                self.feature_names = data['feature_names']
                self.initialized = True
        except Exception as e:
            print(f"Error loading model: {e}")
            self.initialize_model()

# Global model instance
fraud_model = None

def get_fraud_model():
    """Get or create the global fraud model instance"""
    global fraud_model
    if fraud_model is None:
        fraud_model = FraudDetectionModel()
    return fraud_model
