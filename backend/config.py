import os

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY', 'petvision-secret-key-13579')
    UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'uploads')
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16 MB upload limit
    ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'webp'}
    CORS_HEADERS = 'Content-Type'
