# 🚀 Brochure Upload - Quick Start

## What Is This?

Upload a project brochure (PDF or image) and automatically extract all project details to create a property listing!

## ⚡ 3-Step Setup

### 1. Install Dependencies

```bash
cd api
source venv/bin/activate
pip install -r requirements_brochure.txt
```

### 2. Install OCR (for images)

**macOS:**
```bash
brew install tesseract
```

**Ubuntu/Debian:**
```bash
sudo apt-get install tesseract-ocr
```

### 3. Start the API

```bash
npm run dev:brochure
```

Or start everything:
```bash
npm run dev:all
```

## ✨ How to Use

1. Go to **Admin Panel** (`/admin`)
2. Click **"Upload Brochure"** button
3. Upload PDF or image (max 10MB)
4. Click **"Extract Data from Brochure"**
5. Review extracted data
6. Click **"Use This Data"**
7. Complete any missing fields
8. Submit!

## 📊 What Gets Extracted

✅ Project name & developer
✅ RERA number
✅ Location
✅ Prices & plot sizes
✅ Amenities (club house, pool, gym, etc.)
✅ Connectivity details

## 💡 Pro Tips

**For Best Results:**
- Use clear, high-resolution PDFs
- Ensure text is readable (not hand-written)
- Standard brochure format works best

**After Extraction:**
- Review all fields carefully
- Complete missing information (lat/lng, images)
- Verify prices and numbers

## 🎯 Quick Test

1. Find any real estate brochure PDF
2. Upload via "Upload Brochure"
3. See automatic extraction
4. Check confidence score (aim for 70%+)

## 🔧 Running Services

| Command | What it does |
|---------|-------------|
| `npm run dev` | Frontend only |
| `npm run dev:brochure` | Brochure parser only |
| `npm run dev:rera` | RERA verifier only |
| `npm run dev:api` | Both APIs |
| `npm run dev:all` | Everything! |

## 📍 Ports

- Frontend: `http://localhost:5173`
- RERA API: `http://localhost:5000`
- Brochure API: `http://localhost:5001`

## ⚠️ Troubleshooting

**"OCR not available"**
```bash
brew install tesseract  # macOS
# or
sudo apt-get install tesseract-ocr  # Linux
```

**"PDF parsing not available"**
```bash
pip install PyPDF2
```

**Low confidence score?**
- Use clearer brochure
- Try PDF instead of image
- Review and correct manually

## 📚 Full Documentation

See [BROCHURE_UPLOAD_GUIDE.md](./BROCHURE_UPLOAD_GUIDE.md) for complete details.

---

**Ready to go!** Upload a brochure and let AI do the work! 🎉
