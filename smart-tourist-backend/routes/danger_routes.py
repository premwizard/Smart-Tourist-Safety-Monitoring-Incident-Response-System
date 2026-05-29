from flask import Blueprint, request, jsonify

danger_bp = Blueprint('danger', __name__, url_prefix='/api/danger')

@danger_bp.route('/create', methods=['POST'])
def create_danger():
    try:
        data = request.json
        required = ['name', 'location', 'radius', 'severity']
        if not all(k in data for k in required):
            return jsonify({'error': 'Missing required fields'}), 400

        loc = data['location']
        if 'latitude' not in loc or 'longitude' not in loc:
            return jsonify({'error': 'Invalid location'}), 400

        from flask import current_app
        danger_model = current_app.danger_model

        danger_id = danger_model.create_danger_zone(
            name=data['name'],
            latitude=loc['latitude'],
            longitude=loc['longitude'],
            radius=data.get('radius', 500),
            severity=data.get('severity', 'medium'),
            description=data.get('description', '')
        )

        return jsonify({'message': 'Danger zone created', 'id': danger_id}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@danger_bp.route('/all', methods=['GET'])
def get_all_dangers():
    try:
        from flask import current_app
        danger_model = current_app.danger_model
        zones = danger_model.get_all_danger_zones()
        return jsonify({'count': len(zones), 'zones': zones}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@danger_bp.route('/<danger_id>', methods=['GET'])
def get_danger(danger_id):
    try:
        from flask import current_app
        danger_model = current_app.danger_model
        zone = danger_model.get_danger_zone(danger_id)
        if not zone:
            return jsonify({'error': 'Not found'}), 404
        return jsonify(zone), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@danger_bp.route('/<danger_id>', methods=['PUT'])
def update_danger(danger_id):
    try:
        data = request.json or {}
        from flask import current_app
        danger_model = current_app.danger_model
        ok = danger_model.update_danger_zone(danger_id, **data)
        if ok:
            return jsonify({'message': 'Updated'}), 200
        return jsonify({'error': 'Update failed'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@danger_bp.route('/<danger_id>', methods=['DELETE'])
def delete_danger(danger_id):
    try:
        from flask import current_app
        danger_model = current_app.danger_model
        ok = danger_model.delete_danger_zone(danger_id)
        if ok:
            return jsonify({'message': 'Deleted'}), 200
        return jsonify({'error': 'Not found'}), 404
    except Exception as e:
        return jsonify({'error': str(e)}), 500
