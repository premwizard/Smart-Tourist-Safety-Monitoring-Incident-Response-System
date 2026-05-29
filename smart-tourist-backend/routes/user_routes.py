from flask import Blueprint, request, jsonify
from models.user_model import UserModel

user_bp = Blueprint('user', __name__, url_prefix='/api/user')

@user_bp.route('/register', methods=['POST'])
def register_user():
    """Register a new user"""
    try:
        data = request.json
        
        # Validate input
        required_fields = ['name', 'email', 'phone', 'location']
        if not all(field in data for field in required_fields):
            return jsonify({'error': 'Missing required fields'}), 400
        
        # Get database from app context
        from flask import current_app
        user_model = current_app.user_model
        
        user_id = user_model.create_user(
            name=data['name'],
            email=data['email'],
            phone=data['phone'],
            location=data['location']
        )
        
        return jsonify({
            'message': 'User registered successfully',
            'userId': user_id
        }), 201
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@user_bp.route('/all', methods=['GET'])
def get_all_users():
    """Get all registered users"""
    try:
        from flask import current_app
        user_model = current_app.user_model
        
        users = user_model.get_all_users()
        return jsonify({
            'count': len(users),
            'users': users
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@user_bp.route('/<user_id>', methods=['GET'])
def get_user(user_id):
    """Get user by ID"""
    try:
        from flask import current_app
        user_model = current_app.user_model
        
        user = user_model.get_user(user_id)
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        return jsonify(user), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@user_bp.route('/<user_id>/location', methods=['PUT'])
def update_user_location(user_id):
    """Update user's current location"""
    try:
        data = request.json
        
        if 'latitude' not in data or 'longitude' not in data:
            return jsonify({'error': 'Missing latitude or longitude'}), 400
        
        from flask import current_app
        user_model = current_app.user_model
        
        if user_model.update_user_location(user_id, data['latitude'], data['longitude']):
            return jsonify({'message': 'Location updated successfully'}), 200
        else:
            return jsonify({'error': 'Failed to update location'}), 500
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@user_bp.route('/<user_id>', methods=['DELETE'])
def delete_user(user_id):
    """Delete a user"""
    try:
        from flask import current_app
        user_model = current_app.user_model
        
        if user_model.delete_user(user_id):
            return jsonify({'message': 'User deleted successfully'}), 200
        else:
            return jsonify({'error': 'User not found'}), 404
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500
