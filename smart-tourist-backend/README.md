# Smart Tourist Backend

Flask-based REST API for the Smart Tourist Safety Monitoring System.

## Quick Start

### 1. Install Dependencies
```bash
pip install -r requirements.txt
```

### 2. Configure Environment
Create `.env` file:
```
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

### 3. Run Server
```bash
python app.py
```

Server will start on `http://localhost:5000`

## Project Structure

- **app.py** - Main Flask application with route registration
- **routes/** - API endpoint definitions
  - ai_routes.py - Gemini AI endpoints
  - user_routes.py - User management
  - incident_routes.py - Incident reporting
- **models/** - MongoDB database models
  - user_model.py - User schema and methods
  - danger_model.py - Danger zones schema
  - incident_model.py - Incidents schema

## API Endpoints

### Health Check
```
GET /api/health
```

### AI Routes
```
POST /api/ai/safety-score
```

### User Routes
```
POST /api/user/register
GET /api/user/all
GET /api/user/{id}
PUT /api/user/{id}/location
DELETE /api/user/{id}
```

### Incident Routes
```
POST /api/incident/report
GET /api/incident/all
GET /api/incident/{id}
GET /api/incident/type/{type}
GET /api/incident/location/{lat}/{lng}
PUT /api/incident/{id}/status
DELETE /api/incident/{id}
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| MONGO_URI | MongoDB connection string | mongodb+srv://... |
| GEMINI_API_KEY | Google Gemini API key | AIza... |

## Dependencies

- **Flask** - Web framework
- **Flask-CORS** - Cross-origin requests
- **PyMongo** - MongoDB driver
- **python-dotenv** - Environment variables
- **requests** - HTTP library
- **dnspython** - DNS support for MongoDB

## Error Handling

All endpoints return JSON responses with appropriate HTTP status codes:
- 200 - Success
- 201 - Created
- 400 - Bad request
- 404 - Not found
- 500 - Server error

## Database Schema

### Users Collection
```json
{
  "_id": ObjectId,
  "name": "string",
  "email": "string",
  "phone": "string",
  "location": { "latitude": number, "longitude": number },
  "created_at": timestamp,
  "updated_at": timestamp
}
```

### Danger Zones Collection
```json
{
  "_id": ObjectId,
  "name": "string",
  "location": { "latitude": number, "longitude": number },
  "radius": number,
  "severity": "low|medium|high|critical",
  "description": "string",
  "created_at": timestamp,
  "updated_at": timestamp
}
```

### Incidents Collection
```json
{
  "_id": ObjectId,
  "user_id": "string",
  "type": "theft|accident|harassment|other",
  "description": "string",
  "location": { "latitude": number, "longitude": number },
  "image_url": "string|null",
  "status": "reported|investigating|resolved",
  "created_at": timestamp,
  "updated_at": timestamp
}
```

## Troubleshooting

### MongoDB Connection Failed
- Verify MONGO_URI in .env
- Check network access in MongoDB Atlas
- Ensure IP whitelist includes your machine

### Gemini API Error
- Verify GEMINI_API_KEY is correct
- Check API is enabled in Google Cloud
- Ensure API quota hasn't been exceeded

### CORS Errors
- Backend has CORS enabled for all origins
- Verify frontend is making requests to correct backend URL

## Development

For development with auto-reload:
```bash
python app.py
```
(debug mode is enabled by default)

## Production Deployment

1. Set FLASK_ENV=production
2. Set FLASK_DEBUG=False
3. Use production WSGI server (Gunicorn, uWSGI)
4. Use managed MongoDB service
5. Set up proper logging and monitoring
