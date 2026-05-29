from pymongo import MongoClient
from datetime import datetime
from bson import ObjectId

class DangerModel:
    """Danger zones model for MongoDB"""
    
    def __init__(self, db):
        self.collection = db['danger_zones']
    
    def create_danger_zone(self, name, latitude, longitude, radius, severity, description):
        """Create a new danger zone"""
        danger_data = {
            'name': name,
            'location': {
                'latitude': latitude,
                'longitude': longitude
            },
            'radius': radius,  # in meters
            'severity': severity,  # low, medium, high, critical
            'description': description,
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        result = self.collection.insert_one(danger_data)
        return str(result.inserted_id)
    
    def get_danger_zone(self, danger_id):
        """Get danger zone by ID"""
        try:
            zone = self.collection.find_one({'_id': ObjectId(danger_id)})
            if zone:
                zone['_id'] = str(zone['_id'])
            return zone
        except:
            return None
    
    def get_all_danger_zones(self):
        """Get all danger zones"""
        zones = list(self.collection.find())
        for zone in zones:
            zone['_id'] = str(zone['_id'])
        return zones
    
    def get_danger_zones_near_location(self, latitude, longitude, search_radius=5000):
        """Get danger zones near a location (within search_radius in meters)"""
        # Simple distance check (can be improved with MongoDB geospatial queries)
        zones = self.get_all_danger_zones()
        nearby_zones = []
        
        for zone in zones:
            lat = zone['location']['latitude']
            lon = zone['location']['longitude']
            # Simple Haversine approximation
            distance = ((lat - latitude)**2 + (lon - longitude)**2)**0.5 * 111000  # Convert to meters
            if distance <= search_radius:
                nearby_zones.append(zone)
        
        return nearby_zones
    
    def update_danger_zone(self, danger_id, **kwargs):
        """Update danger zone"""
        try:
            update_data = {k: v for k, v in kwargs.items() if k in ['name', 'severity', 'description', 'radius']}
            if update_data:
                update_data['updated_at'] = datetime.utcnow()
                self.collection.update_one(
                    {'_id': ObjectId(danger_id)},
                    {'$set': update_data}
                )
            return True
        except:
            return False
    
    def delete_danger_zone(self, danger_id):
        """Delete a danger zone"""
        try:
            result = self.collection.delete_one({'_id': ObjectId(danger_id)})
            return result.deleted_count > 0
        except:
            return False
