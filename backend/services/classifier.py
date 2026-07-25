import os
import joblib
import numpy as np
import cv2
from skimage.feature import hog

class ClassifierService:
    def __init__(self):
        # Resolve paths to model files
        current_dir = os.path.dirname(os.path.abspath(__file__))
        model_dir = os.path.join(os.path.dirname(current_dir), 'model')
        
        self.model_path = os.path.join(model_dir, 'svm_model.pkl')
        self.scaler_path = os.path.join(model_dir, 'scaler.pkl')
        self.label_encoder_path = os.path.join(model_dir, 'label_encoder.pkl')
        
        # Load files
        if not os.path.exists(self.model_path):
            raise FileNotFoundError(f"Model file not found at {self.model_path}")
        if not os.path.exists(self.scaler_path):
            raise FileNotFoundError(f"Scaler file not found at {self.scaler_path}")
            
        print("Loading classification models...")
        self.model = joblib.load(self.model_path)
        self.scaler = joblib.load(self.scaler_path)
        
        if os.path.exists(self.label_encoder_path):
            self.label_encoder = joblib.load(self.label_encoder_path)
        else:
            self.label_encoder = None
            
        print("Classification models loaded successfully!")

    def preprocess_image(self, file_bytes):
        # Convert file bytes to numpy array and decode with OpenCV
        nparr = np.frombuffer(file_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        if img is None:
            raise ValueError("Could not decode image files. Ensure it is a valid image.")
            
        # 1. Convert to grayscale
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        
        # 2. Resize to 128x128 (MUST match notebook exactly)
        resized = cv2.resize(gray, (128, 128))
        
        # 3. Extract HOG features (MUST match training parameters exactly)
        features = hog(
            resized,
            orientations=9,
            pixels_per_cell=(8, 8),
            cells_per_block=(2, 2),
            block_norm='L2-Hys',
            visualize=False
        )
        
        # 4. Scale features using the loaded scaler (DO NOT refit)
        scaled = self.scaler.transform([features])
        return scaled

    def predict(self, file_bytes):
        # Preprocess
        scaled_features = self.preprocess_image(file_bytes)
        
        # Predict class
        pred = self.model.predict(scaled_features)[0]
        
        # Get decision function value to estimate confidence
        decision_val = self.model.decision_function(scaled_features)
        
        # If it's binary classification, decision_val is a single scalar representing the distance from the hyperplane.
        # We can map this to a probability/confidence percentage using a sigmoid mapping of the absolute distance:
        # P = 1 / (1 + exp(-|d|)) which scales between 0.5 (on the boundary) and 1.0 (highly confident).
        dist = float(decision_val[0]) if hasattr(decision_val, '__len__') else float(decision_val)
        confidence = 1.0 / (1.0 + np.exp(-abs(dist)))
        
        # Get label string
        if self.label_encoder is not None:
            # Map pred class index to actual label string using encoder
            label_name = str(self.label_encoder.inverse_transform([pred])[0])
        else:
            label_name = "Dog" if pred == 1 else "Cat"
            
        return {
            "label": label_name,
            "confidence": float(confidence),
            "raw_decision_value": dist
        }
