from flask import Blueprint, request, jsonify
from pymongo import MongoClient
import os
from utils.auth import hash_password, verify_password, generate_token

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')

# MongoDB connection
client = MongoClient(os.getenv('MONGO_URI', 'mongodb://localhost:27017/smart_tourist_db'))
db = client['smart_tourist_db']
users_collection = db['users']

@auth_bp.route('/register', methods=['POST'])
def register():
    """Register a new user"""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({'error': 'Invalid or missing JSON body'}), 400

    name = data.get('name', '').strip()
    email = data.get('email', '').strip().lower()
    phone = data.get('phone', '').strip()
    password = data.get('password', '')
    confirm_password = data.get('confirmPassword', '')

    # Validation
    if not all([name, email, phone, password, confirm_password]):
        return jsonify({'error': 'All fields are required'}), 400

    if len(password) < 6:
        return jsonify({'error': 'Password must be at least 6 characters'}), 400

    if password != confirm_password:
        return jsonify({'error': 'Passwords do not match'}), 400

    if '@' not in email or '.' not in email:
        return jsonify({'error': 'Invalid email format'}), 400

    # Check if user already exists
    existing_user = users_collection.find_one({'email': email})
    if existing_user:
        return jsonify({'error': 'User with this email already exists'}), 409

    # Create new user
    user_doc = {
        'name': name,
        'email': email,
        'phone': phone,
        'password': hash_password(password),
        'role': 'user',
        'location': {'latitude': 0, 'longitude': 0},
        'created_at': __import__('datetime').datetime.utcnow(),
        'updated_at': __import__('datetime').datetime.utcnow(),
    }

    result = users_collection.insert_one(user_doc)
    user_id = result.inserted_id

    # Generate token
    token = generate_token(user_id, role='user')

    return jsonify({
        'message': 'User registered successfully',
        'token': token,
        'user': {
            'id': str(user_id),
            'name': name,
            'email': email,
            'phone': phone,
            'role': 'user'
        }
    }), 201


@auth_bp.route('/login', methods=['POST'])
def login():
    """Login user with email and password"""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({'error': 'Invalid or missing JSON body'}), 400

    email = data.get('email', '').strip().lower()
    password = data.get('password', '')

    if not email or not password:
        return jsonify({'error': 'Email and password are required'}), 400

    # Find user
    user = users_collection.find_one({'email': email})
    if not user:
        return jsonify({'error': 'Invalid email or password'}), 401

    # Verify password
    if not verify_password(password, user.get('password', '')):
        return jsonify({'error': 'Invalid email or password'}), 401

    # Generate token
    token = generate_token(user['_id'], role=user.get('role', 'user'))

    return jsonify({
        'message': 'Login successful',
        'token': token,
        'user': {
            'id': str(user['_id']),
            'name': user.get('name'),
            'email': user.get('email'),
            'phone': user.get('phone'),
            'role': user.get('role', 'user')
        }
    }), 200


@auth_bp.route('/admin-login', methods=['POST'])
def admin_login():
    """Login admin with email and password"""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({'error': 'Invalid or missing JSON body'}), 400

    email = data.get('email', '').strip().lower()
    password = data.get('password', '')

    if not email or not password:
        return jsonify({'error': 'Email and password are required'}), 400

    # Find admin user
    admin = users_collection.find_one({'email': email, 'role': 'admin'})
    if not admin:
        return jsonify({'error': 'Invalid admin email or password'}), 401

    # Verify password
    if not verify_password(password, admin.get('password', '')):
        return jsonify({'error': 'Invalid admin email or password'}), 401

    # Generate token
    token = generate_token(admin['_id'], role='admin')

    return jsonify({
        'message': 'Admin login successful',
        'token': token,
        'user': {
            'id': str(admin['_id']),
            'name': admin.get('name'),
            'email': admin.get('email'),
            'role': 'admin'
        }
    }), 200


@auth_bp.route('/verify-token', methods=['GET'])
def verify_token_route():
    """Verify if token is still valid"""
    from utils.auth import token_required, verify_token
    
    token = None
    if 'Authorization' in request.headers:
        auth_header = request.headers['Authorization']
        try:
            token = auth_header.split(" ")[1]
        except IndexError:
            return jsonify({'error': 'Invalid token format'}), 401
    
    if not token:
        return jsonify({'error': 'Token is missing'}), 401
    
    payload = verify_token(token)
    if not payload:
        return jsonify({'error': 'Token is invalid or expired'}), 401
    
    user_id = payload.get('user_id')
    user = users_collection.find_one({'_id': __import__('bson').ObjectId(user_id)})
    
    if not user:
        return jsonify({'error': 'User not found'}), 404
    
    return jsonify({
        'valid': True,
        'user': {
            'id': str(user['_id']),
            'name': user.get('name'),
            'email': user.get('email'),
            'role': user.get('role', 'user')
        }
    }), 200
