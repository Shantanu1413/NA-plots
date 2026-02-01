# RERA Verification API

This API verifies RERA (Real Estate Regulatory Authority) numbers against the official Maharashtra RERA website.

## Setup

1. Install Python dependencies:
```bash
cd api
pip install -r requirements.txt
```

2. Run the API server:
```bash
python rera_verification.py
```

The API will run on `http://localhost:5000`

## API Endpoints

### POST /api/verify-rera
Verify a RERA number

**Request Body:**
```json
{
  "reraNumber": "P52100000001"
}
```

**Response:**
```json
{
  "verified": true,
  "project": {
    "rera_id": "P52100000001",
    "name": "Project Name",
    "promoter": "Developer Name",
    "state": "Maharashtra",
    "district": "Pune",
    "pincode": "411001",
    "last_modified": "01/01/2024"
  },
  "message": "RERA number verified successfully"
}
```

### POST /api/search-rera
Search for RERA projects by name or number

**Request Body:**
```json
{
  "searchTerm": "PROJECT NAME"
}
```

**Response:**
```json
{
  "projects": [...],
  "count": 5,
  "message": "Found 5 project(s)"
}
```

### GET /health
Health check endpoint

**Response:**
```json
{
  "status": "healthy"
}
```
