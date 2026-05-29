from flask import Blueprint, request, jsonify
from models.incident_model import IncidentModel

incident_bp = Blueprint('incident', __name__, url_prefix='/api/incident')

@incident_bp.route('/report', methods=['POST'])
def report_incident():
    """Report a new incident"""
    try:
        data = request.json
        
        # Validate input
        required_fields = ['user_id', 'type', 'description', 'location']
        if not all(field in data for field in required_fields):
            return jsonify({'error': 'Missing required fields'}), 400
        
        location = data['location']
        if 'latitude' not in location or 'longitude' not in location:
            return jsonify({'error': 'Missing location coordinates'}), 400
        
        from flask import current_app
        incident_model = current_app.incident_model
        
        incident_id = incident_model.create_incident(
            user_id=data['user_id'],
            incident_type=data['type'],
            description=data['description'],
            latitude=location['latitude'],
            longitude=location['longitude'],
            image_url=data.get('image_url')
        )
        
        return jsonify({
            'message': 'Incident reported successfully',
            'incidentId': incident_id
        }), 201
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@incident_bp.route('/all', methods=['GET'])
def get_all_incidents():
    """Get all incidents"""
    try:
        from flask import current_app
        incident_model = current_app.incident_model
        
        incidents = incident_model.get_all_incidents()
        return jsonify({
            'count': len(incidents),
            'incidents': incidents
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@incident_bp.route('/<incident_id>', methods=['GET'])
def get_incident(incident_id):
    """Get incident by ID"""
    try:
        from flask import current_app
        incident_model = current_app.incident_model
        
        incident = incident_model.get_incident(incident_id)
        if not incident:
            return jsonify({'error': 'Incident not found'}), 404
        
        return jsonify(incident), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@incident_bp.route('/type/<incident_type>', methods=['GET'])
def get_incidents_by_type(incident_type):
    """Get incidents by type"""
    try:
        from flask import current_app
        incident_model = current_app.incident_model
        
        incidents = incident_model.get_incidents_by_type(incident_type)
        return jsonify({
            'count': len(incidents),
            'incidents': incidents,
            'type': incident_type
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@incident_bp.route('/location/<float:latitude>/<float:longitude>', methods=['GET'])
def get_incidents_near_location(latitude, longitude):
    """Get incidents near a location"""
    try:
        radius = request.args.get('radius', 5000, type=int)
        
        from flask import current_app
        incident_model = current_app.incident_model
        
        incidents = incident_model.get_incidents_near_location(latitude, longitude, radius)
        return jsonify({
            'count': len(incidents),
            'incidents': incidents,
            'center': {'latitude': latitude, 'longitude': longitude},
            'radius': radius
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@incident_bp.route('/<incident_id>/status', methods=['PUT'])
def update_incident_status(incident_id):
    """Update incident status"""
    try:
        data = request.json
        
        if 'status' not in data:
            return jsonify({'error': 'Status field is required'}), 400
        
        from flask import current_app
        incident_model = current_app.incident_model
        
        if incident_model.update_incident_status(incident_id, data['status']):
            return jsonify({'message': 'Incident status updated'}), 200
        else:
            return jsonify({'error': 'Invalid status or incident not found'}), 400
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@incident_bp.route('/<incident_id>', methods=['DELETE'])
def delete_incident(incident_id):
    """Delete an incident"""
    try:
        from flask import current_app
        incident_model = current_app.incident_model
        
        if incident_model.delete_incident(incident_id):
            return jsonify({'message': 'Incident deleted successfully'}), 200
        else:
            return jsonify({'error': 'Incident not found'}), 404
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500
