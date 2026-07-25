import time
from flask import Blueprint, request, jsonify
from services.classifier import ClassifierService
from config import Config

predict_bp = Blueprint('predict', __name__)

# Initialize the classifier service
try:
    classifier = ClassifierService()
except Exception as e:
    print(f"Error initializing ClassifierService: {e}")
    classifier = None

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in Config.ALLOWED_EXTENSIONS

@predict_bp.route('/predict', methods=['POST'])
def predict_image():
    if classifier is None:
        return jsonify({"error": "Classifier service is not loaded/available. Please check model files."}), 500
        
    if 'image' not in request.files:
        return jsonify({"error": "No image file provided in request. Expecting form-data key 'image'"}), 400
        
    file = request.files['image']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
        
    if file and allowed_file(file.filename):
        try:
            start_time = time.perf_counter()
            
            # Read file bytes
            file_bytes = file.read()
            
            # Predict
            result = classifier.predict(file_bytes)
            
            elapsed_time = time.perf_counter() - start_time
            
            return jsonify({
                "predicted_label": result["label"],
                "confidence": round(result["confidence"] * 100, 2), # percentage e.g. 85.5
                "processing_time_ms": round(elapsed_time * 1000, 2),
                "filename": file.filename
            }), 200
            
        except Exception as e:
            return jsonify({"error": f"Failed to process image: {str(e)}"}), 500
            
    return jsonify({"error": "File extension not allowed. Use PNG, JPG, JPEG, or WEBP"}), 400
