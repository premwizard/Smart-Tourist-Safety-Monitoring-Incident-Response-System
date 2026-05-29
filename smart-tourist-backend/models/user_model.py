from pymongo import MongoClient
from datetime import datetime
from bson import ObjectId

class UserModel:
    """User model for MongoDB"""
    
    def __init__(self, db):
        self.collection = db['users']
    
    def create_user(self, name, email, phone, location):
        """Create a new user"""
        user_data = {
            'name': name,
            'email': email,
            'phone': phone,
            'location': {
                'latitude': location['latitude'],
                'longitude': location['longitude']
            },
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        result = self.collection.insert_one(user_data)
        return str(result.inserted_id)
    
    def get_user(self, user_id):
        """Get user by ID"""
        try:
            user = self.collection.find_one({'_id': ObjectId(user_id)})
            if user:
                user['_id'] = str(user['_id'])
            return user
        except:
            return None
    
    def get_all_users(self):
        """Get all users"""
        users = list(self.collection.find())
        for user in users:
            user['_id'] = str(user['_id'])
        return users
    
    def update_user_location(self, user_id, latitude, longitude):
        """Update user's current location"""
        try:
            self.collection.update_one(
                {'_id': ObjectId(user_id)},
                {
                    '$set': {
                        'location.latitude': latitude,
                        'location.longitude': longitude,
                        'updated_at': datetime.utcnow()
                    }
                }
            )
            return True
        except:
            return False
    
    def delete_user(self, user_id):
        """Delete a user"""
        try:
            result = self.collection.delete_one({'_id': ObjectId(user_id)})
            return result.deleted_count > 0
        except:
            return False
