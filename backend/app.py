import os
from flask import Flask, jsonify
from flask_cors import CORS
from config import Config
from routes.predict import predict_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    
    # Enable CORS for all routes (supporting localhost frontend development)
    CORS(app)
    
    # Ensure upload directory exists
    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
    
    # Register blueprints
    app.register_blueprint(predict_bp)
    
    # Root Health Check route
    @app.route('/', methods=['GET'])
    def health_check():
        return jsonify({
            "status": "healthy",
            "message": "PetVision Classification Service is online.",
            "model_architecture": "Support Vector Machine (SVM)",
            "supported_classes": ["Cat", "Dog"],
            "image_input_size": "128x128 (HOG features)"
        }), 200

    # Error Handlers
    @app.errorhandler(413)
    def file_too_large(e):
        return jsonify({"error": "File size exceeds the 16MB limit"}), 413
        
    @app.errorhandler(404)
    def not_found(e):
        return jsonify({"error": "Endpoint not found"}), 404
        
    @app.errorhandler(500)
    def server_error(e):
        return jsonify({"error": "Internal server error"}), 500

    return app

if __name__ == '__main__':
    app = create_app()
    # Read host and port from environment variables or default to 0.0.0.0 and 5000
    host = os.environ.get('HOST', '127.0.0.1')
    port = int(os.environ.get('PORT', 5000))
    print(f"Starting PetVision Backend on http://{host}:{port}")
    app.run(host=host, port=port, debug=False)
