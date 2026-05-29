from flask import Flask
from flask_cors import CORS
from pymongo import MongoClient
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Import route blueprints
from routes.ai_routes import ai_bp
from routes.user_routes import user_bp
from routes.incident_routes import incident_bp
from routes.auth_routes import auth_bp
from routes.danger_routes import danger_bp

# Import models
from models.user_model import UserModel
from models.danger_model import DangerModel
from models.incident_model import IncidentModel

def create_app():
    """Application factory"""
    app = Flask(__name__)
    
    # Enable CORS
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    
    # MongoDB connection - fallback to local if URI is placeholder
    mongo_uri = os.getenv('MONGO_URI', 'mongodb://localhost:27017/smart_tourist_db')
    
    # Fallback to local MongoDB if URI is placeholder
    if 'your-cluster' in mongo_uri or not mongo_uri:
        mongo_uri = 'mongodb://localhost:27017/smart_tourist_db'
    
    try:
        client = MongoClient(mongo_uri, serverSelectionTimeoutMS=5000)
        db = client['smart_tourist_db']
        # Test connection
        client.server_info()
        print("✓ MongoDB connected successfully")
    except Exception as e:
        print(f"✗ MongoDB connection failed: {e}")
        print(f"  Make sure MongoDB is running locally on port 27017 or set MONGO_URI in .env")
        raise
    
    # Initialize models
    app.user_model = UserModel(db)
    app.danger_model = DangerModel(db)
    app.incident_model = IncidentModel(db)
    
    # Register blueprints
    app.register_blueprint(ai_bp)
    app.register_blueprint(user_bp)
    app.register_blueprint(incident_bp)
    app.register_blueprint(danger_bp)
    app.register_blueprint(auth_bp)
    
    # Health check endpoint
    @app.route('/api/health', methods=['GET'])
    def health():
        return {'status': 'ok', 'message': 'Smart Tourist Backend is running'}, 200
    
    return app

if __name__ == '__main__':
    app = create_app()
    print("\n✓ Smart Tourist Backend initialized")
    print("✓ Routes registered: /api/ai, /api/user, /api/incident, /api/auth")
    print("✓ Starting server on http://localhost:5000\n")
    app.run(debug=True, host='0.0.0.0', port=5000)
