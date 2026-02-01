# Quick Start: RERA Verification

This is a quick guide to get the RERA verification feature up and running in under 5 minutes.

## Quick Setup

### Step 1: Install Python Dependencies

```bash
cd api
pip install -r requirements.txt
cd ..
```

### Step 2: Update Environment Variables

Add to your `.env` file (or create one from `.env.example`):

```bash
VITE_RERA_API_URL=http://localhost:5000
```

### Step 3: Start Both Services

**Option A: Two Terminals (Recommended)**

Terminal 1:
```bash
npm run dev
```

Terminal 2:
```bash
npm run dev:api
```

**Option B: Single Command**
```bash
npm run dev:all
```

## How It Works

### When Adding a New Property:

1. Navigate to Admin Panel → Click "Add New Property"
2. Enter property details including RERA Number
3. Click "Verify RERA" button (optional - will auto-verify on submit)
4. Submit the form
5. ✅ Property is added ONLY if RERA is verified

### Visual Indicators:

- 🟢 **Green Border** = RERA Verified
- 🔴 **Red Border** = RERA Not Found
- ⏳ **Loader** = Verification in Progress

## API Endpoints Summary

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/verify-rera` | POST | Verify a RERA number |
| `/api/search-rera` | POST | Search RERA projects |
| `/health` | GET | API health check |

## Test It Out

1. Go to http://localhost:5173/admin (or your local URL)
2. Click "Add New Property"
3. Enter a RERA number from https://maharera.maharashtra.gov.in
4. Click "Verify RERA"
5. See instant verification!

## Troubleshooting

### API Not Running?
```bash
# Check if Python is installed
python --version

# Manually start the API
cd api
python rera_verification.py
```

### Can't Connect to API?
- Check that port 5000 is not in use
- Verify `VITE_RERA_API_URL` in `.env` file
- Check browser console for CORS errors

### Verification Always Fails?
- Ensure the RERA number format is correct
- Check if the project exists on official RERA website
- Try a different RERA number

## What Happens Behind the Scenes?

1. User enters RERA number
2. Frontend sends request to Python API
3. Python API scrapes Maharashtra RERA website
4. API returns verification result
5. Frontend updates UI based on result
6. Only verified properties can be saved

## Need More Help?

See the full documentation: [RERA_VERIFICATION_SETUP.md](./RERA_VERIFICATION_SETUP.md)

---

**That's it! You're ready to verify RERA numbers.** 🎉
