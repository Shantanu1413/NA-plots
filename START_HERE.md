# 🚀 RERA Verification - Quick Start

## ✅ Setup Complete!

Your RERA verification system is now ready to use!

## 📦 What's Installed

- ✅ Python virtual environment created
- ✅ All Python dependencies installed
- ✅ Environment variables configured
- ✅ API tested and working

## 🎯 How to Start Everything

### Option 1: Run in Separate Terminals (Recommended)

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - RERA API:**
```bash
npm run dev:api
```

### Option 2: Run Everything at Once
```bash
npm run dev:all
```

## 🌐 Access Points

- **Frontend:** http://localhost:5173
- **Admin Panel:** http://localhost:5173/admin
- **RERA API:** http://localhost:5000
- **API Health Check:** http://localhost:5000/health

## 📝 How to Use RERA Verification

1. Navigate to Admin Panel (http://localhost:5173/admin)
2. Click **"Add New Property"** button
3. Fill in the property details
4. Enter a RERA number (e.g., from https://maharera.maharashtra.gov.in)
5. Click **"Verify RERA"** button
6. See instant verification:
   - 🟢 **Green border** = RERA Verified ✅
   - 🔴 **Red border** = Not Found ❌
7. Submit the form - only verified properties will be saved!

## 🧪 Test It Out

Try verifying a real RERA number from the Maharashtra RERA website:
1. Visit: https://maharera.maharashtra.gov.in/projects-search-result
2. Search for any project
3. Copy the RERA registration number
4. Use it in your admin panel!

## 🛑 Stopping the Services

**Stop the RERA API:**
- Press `Ctrl+C` in the terminal running the API

**Stop the Frontend:**
- Press `Ctrl+C` in the terminal running npm

## 📚 Documentation

- **Quick Start Guide:** [QUICK_START_RERA.md](./QUICK_START_RERA.md)
- **Full Setup Guide:** [RERA_VERIFICATION_SETUP.md](./RERA_VERIFICATION_SETUP.md)
- **Implementation Details:** [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)
- **UI Changes:** [UI_CHANGES.md](./UI_CHANGES.md)
- **API Documentation:** [api/README.md](./api/README.md)

## ⚙️ Technical Details

### What's Running:

1. **React Frontend (Vite)**
   - Port: 5173
   - Admin panel with RERA verification UI

2. **Python Flask API**
   - Port: 5000
   - Scrapes Maharashtra RERA website
   - Verifies RERA numbers in real-time

### Environment Variables

Your `.env` file is configured with:
```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
VITE_RERA_API_URL=http://localhost:5000
```

## 🔧 Troubleshooting

### API Won't Start?
```bash
cd api
source venv/bin/activate
python rera_verification.py
```

### "Port 5000 already in use"?
```bash
# Find and kill the process using port 5000
lsof -ti:5000 | xargs kill -9
```

### Frontend can't connect to API?
- Check that API is running on port 5000
- Verify `VITE_RERA_API_URL` in `.env` file
- Restart the frontend after changing .env

## 🎉 You're All Set!

Your RERA verification system is ready to ensure only legitimate properties with verified RERA numbers are added to your database.

---

**Need Help?** Check the documentation files listed above or open the project in your code editor.
