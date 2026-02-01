# RERA Verification Setup Guide

This guide explains how to set up and use the RERA verification feature for the Pune Plot Verified admin panel.

## Overview

The RERA verification feature automatically verifies property RERA numbers against the official Maharashtra RERA website (https://maharera.maharashtra.gov.in) before allowing properties to be added to the database.

## Architecture

The implementation consists of three main components:

1. **Python Backend API** (`api/rera_verification.py`)
   - Flask API that scrapes the Maharashtra RERA website
   - Provides endpoints for RERA verification and search

2. **TypeScript Service** (`src/services/reraVerification.ts`)
   - Frontend service to communicate with the Python API
   - Handles API requests and responses

3. **Admin UI Integration** (`src/pages/Admin.tsx`)
   - "Verify RERA" button in the Add Property form
   - Automatic verification on form submission
   - Visual feedback for verification status

## Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn package manager

## Installation

### 1. Install Python Dependencies

Navigate to the `api` directory and install required packages:

```bash
cd api
pip install -r requirements.txt
```

Required packages:
- flask==3.0.0
- flask-cors==4.0.0
- requests==2.31.0
- beautifulsoup4==4.12.2

### 2. Configure Environment Variables

Add the RERA API URL to your `.env` file:

```bash
# RERA Verification API URL
VITE_RERA_API_URL=http://localhost:5000
```

If deploying to production, update this URL to your deployed API endpoint.

### 3. Start the Services

You have two options:

#### Option A: Run services separately (Recommended for development)

Terminal 1 - Start the frontend:
```bash
npm run dev
```

Terminal 2 - Start the RERA API:
```bash
npm run dev:api
# or
cd api && python rera_verification.py
```

#### Option B: Run both services together
```bash
npm run dev:all
```

## Usage

### Adding a New Property with RERA Verification

1. Navigate to the Admin panel (`/admin`)
2. Click the "Add New Property" button
3. Fill in the property details
4. Enter the RERA Number (e.g., `P52100000001`)
5. Click the "Verify RERA" button next to the RERA Number field
   - The system will check the RERA website
   - A green border and checkmark indicate successful verification
   - A red border and X mark indicate verification failure
6. Click "Create Property"
   - If RERA is not verified, the system will automatically attempt verification
   - Only verified properties can be added to the database

### Verification Behavior

- **Manual Verification**: Click "Verify RERA" button to verify before submission
- **Automatic Verification**: On form submission, if RERA is not verified, it will be automatically verified
- **Verified Properties**: Only properties with verified RERA numbers can be added
- **Visual Feedback**:
  - Green border = RERA verified ✓
  - Red border = RERA not found ✗
  - Status message displays verification result

## API Endpoints

### POST /api/verify-rera

Verify a specific RERA number.

**Request:**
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

Search for RERA projects by name or number.

**Request:**
```json
{
  "searchTerm": "PROJECT NAME or RERA NUMBER"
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

Health check endpoint.

**Response:**
```json
{
  "status": "healthy"
}
```

## Deployment

### Deploying the Python API

#### Option 1: Deploy to Heroku

1. Create a `Procfile` in the `api` directory:
```
web: python rera_verification.py
```

2. Deploy to Heroku:
```bash
heroku create your-rera-api
git subtree push --prefix api heroku main
```

#### Option 2: Deploy to Railway

1. Connect your repository to Railway
2. Set the root directory to `api`
3. Railway will auto-detect the Python app

#### Option 3: Deploy to AWS Lambda

Use the Serverless framework or AWS SAM to deploy as a Lambda function.

### Update Environment Variables

After deploying the API, update your `.env` file with the production URL:

```bash
VITE_RERA_API_URL=https://your-api-domain.com
```

## Troubleshooting

### Python API Not Starting

**Error**: `ModuleNotFoundError: No module named 'flask'`

**Solution**: Install Python dependencies:
```bash
cd api
pip install -r requirements.txt
```

### CORS Errors

**Error**: `Access to fetch has been blocked by CORS policy`

**Solution**: The Flask API includes CORS headers. Ensure the API is running and accessible.

### RERA Verification Timeout

**Error**: Verification takes too long or times out

**Solution**: The Maharashtra RERA website may be slow or down. Check:
1. Visit https://maharera.maharashtra.gov.in manually
2. Try again after a few minutes
3. Check your internet connection

### Verification Always Fails

**Issue**: Even valid RERA numbers fail verification

**Solution**:
1. Verify the RERA number format is correct (e.g., `P52100000001`)
2. Check if the project exists on the official website
3. Check API logs for detailed error messages
4. Ensure the Python API is running and accessible

## Testing

### Test RERA Numbers

You can use these test RERA numbers from the Maharashtra RERA website:

- Search for real projects on https://maharera.maharashtra.gov.in
- Copy the RERA registration number
- Test in your admin panel

### Manual API Testing

Test the API directly using curl:

```bash
# Health check
curl http://localhost:5000/health

# Verify RERA
curl -X POST http://localhost:5000/api/verify-rera \
  -H "Content-Type: application/json" \
  -d '{"reraNumber":"P52100000001"}'

# Search projects
curl -X POST http://localhost:5000/api/search-rera \
  -H "Content-Type: application/json" \
  -d '{"searchTerm":"RIYASAT"}'
```

## Security Considerations

1. **Rate Limiting**: Consider implementing rate limiting on the API to prevent abuse
2. **API Authentication**: For production, add authentication to the RERA API
3. **Error Handling**: API errors are logged but not exposed to users
4. **HTTPS**: Use HTTPS for production deployments

## Future Enhancements

Potential improvements for the RERA verification system:

1. **Caching**: Cache verified RERA numbers to reduce API calls
2. **Batch Verification**: Verify multiple RERA numbers at once
3. **Verification History**: Track verification attempts and results
4. **Auto-fill**: Auto-populate property details from RERA data
5. **Scheduled Re-verification**: Periodically re-verify existing properties

## Support

For issues or questions:

1. Check the troubleshooting section above
2. Review API logs in the Python console
3. Check browser console for frontend errors
4. Verify environment variables are correctly set

## License

This RERA verification implementation is part of the Pune Plot Verified project.
