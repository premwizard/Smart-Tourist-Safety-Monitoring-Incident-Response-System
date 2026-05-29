from pymongo import MongoClient
from datetime import datetime
from bson import ObjectId

class IncidentModel:
    """Incident model for MongoDB"""
    
    def __init__(self, db):
        self.collection = db['incidents']
    
    def create_incident(self, user_id, incident_type, description, latitude, longitude, image_url=None):
        """Create a new incident report"""
        incident_data = {
            'user_id': user_id,
            'type': incident_type,  # theft, accident, harassment, other
            'description': description,
            'location': {
                'latitude': latitude,
                'longitude': longitude
            },
            'image_url': image_url,
            'status': 'reported',  # reported, investigating, resolved
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        result = self.collection.insert_one(incident_data)
        return str(result.inserted_id)
    
    def get_incident(self, incident_id):
        """Get incident by ID"""
        try:
            incident = self.collection.find_one({'_id': ObjectId(incident_id)})
            if incident:
                incident['_id'] = str(incident['_id'])
            return incident
        except:
            return None
    
    def get_all_incidents(self):
        """Get all incidents"""
        incidents = list(self.collection.find().sort('created_at', -1))
        for incident in incidents:
            incident['_id'] = str(incident['_id'])
        return incidents
    
    def get_incidents_by_type(self, incident_type):
        """Get incidents by type"""
        incidents = list(self.collection.find({'type': incident_type}).sort('created_at', -1))
        for incident in incidents:
            incident['_id'] = str(incident['_id'])
        return incidents
    
    def get_incidents_near_location(self, latitude, longitude, search_radius=5000):
        """Get incidents near a location"""
        all_incidents = self.get_all_incidents()
        nearby_incidents = []
        
        for incident in all_incidents:
            lat = incident['location']['latitude']
            lon = incident['location']['longitude']
            distance = ((lat - latitude)**2 + (lon - longitude)**2)**0.5 * 111000
            if distance <= search_radius:
                nearby_incidents.append(incident)
        
        return nearby_incidents
    
    def update_incident_status(self, incident_id, status):
        """Update incident status"""
        try:
            if status in ['reported', 'investigating', 'resolved']:
                self.collection.update_one(
                    {'_id': ObjectId(incident_id)},
                    {'$set': {'status': status, 'updated_at': datetime.utcnow()}}
                )
                return True
        except:
            pass
        return False
    
    def delete_incident(self, incident_id):
        """Delete an incident"""
        try:
            result = self.collection.delete_one({'_id': ObjectId(incident_id)})
            return result.deleted_count > 0
        except:
            return False
