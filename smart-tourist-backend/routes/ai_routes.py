from flask import Blueprint, request, jsonify
import requests
import os
import json

ai_bp = Blueprint('ai', __name__, url_prefix='/api/ai')

@ai_bp.route('/safety-score', methods=['POST'])
def get_safety_score():
    """Calculate safety score using Google Gemini API"""
    # Validate request JSON
    data = request.get_json(silent=True)
    if not data:
        return jsonify({'error': 'Invalid or missing JSON body'}), 400

    location = data.get('location', {})
    crime_data = data.get('crimeData', {})
    crowd_density = data.get('crowdDensity', 'low')

    location_str = f"Latitude: {location.get('latitude')}, Longitude: {location.get('longitude')}"
    crime_str = f"Crime incidents: {crime_data.get('incidents', 0)}, Theft: {crime_data.get('theft', 0)}, Harassment: {crime_data.get('harassment', 0)}"

    prompt = f"""
    Analyze the safety of a location based on the following data:
    Location: {location_str}
    Crime Data: {crime_str}
    Crowd Density: {crowd_density}

    Please provide:
    1. A safety score from 0-100 (100 being safest)
    2. Risk level (Low, Medium, High, Critical)
    3. A brief safety message with recommendations

    Format your response as JSON with keys: safetyScore, riskLevel, message
    """

    gemini_api_key = os.getenv('GEMINI_API_KEY')
    if not gemini_api_key:
        return jsonify({'error': 'Gemini API key not configured on server. Set GEMINI_API_KEY in .env'}), 500

    # Prepare Gemini API call
    gemini_url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent"
    headers = {'Content-Type': 'application/json'}
    payload = {"contents": [{"parts": [{"text": prompt}]}]}

    try:
        response = requests.post(
            f"{gemini_url}?key={gemini_api_key}",
            json=payload,
            headers=headers,
            timeout=15
        )
    except requests.RequestException as re:
        return jsonify({'error': f'Failed to contact Gemini API: {str(re)}'}), 502

    # Non-200 response from Gemini
    if response.status_code != 200:
        # try to include remote response body for debugging
        try:
            remote = response.json()
        except Exception:
            remote = response.text
        return jsonify({'error': 'Gemini API returned an error', 'details': remote}), 502

    try:
        result = response.json()
        ai_response = result.get('candidates', [{}])[0].get('content', {}).get('parts', [{}])[0].get('text', '')
    except Exception as e:
        return jsonify({'error': 'Failed to parse Gemini response', 'details': str(e)}), 502

    # Try to parse JSON from the AI text response, be permissive
    try:
        json_str = ai_response
        if '```json' in ai_response:
            json_str = ai_response.split('```json')[1].split('```')[0]
        elif '{' in ai_response and '}' in ai_response:
            json_str = ai_response[ai_response.find('{'):ai_response.rfind('}')+1]

        safety_data = json.loads(json_str)
    except Exception:
        # Fallback response if parsing fails
        safety_data = {
            'safetyScore': 65,
            'riskLevel': 'Medium',
            'message': ai_response[:200] if isinstance(ai_response, str) else 'AI response processed'
        }

    return jsonify(safety_data), 200
