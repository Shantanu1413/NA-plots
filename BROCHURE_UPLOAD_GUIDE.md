# 📄 Brochure Upload Feature - Complete Guide

## 🎉 Overview

Your admin panel now includes an **AI-powered brochure upload feature** that automatically extracts project details from PDF or image brochures!

## ✨ What It Does

Upload a project brochure (PDF/JPG/PNG) and the system will:
- 📝 Extract project name, developer, location
- 🏢 Find RERA number
- 💰 Detect prices and plot sizes
- 🏗️ Extract amenities
- 📍 Identify connectivity details
- ⚡ Auto-fill the entire property form!

## 🚀 Quick Setup (3 Steps)

### Step 1: Install Python Dependencies

```bash
cd api
source venv/bin/activate
pip install -r requirements_brochure.txt
```

**For macOS users (OCR support):**
```bash
brew install tesseract
```

**For Ubuntu/Debian users:**
```bash
sudo apt-get install tesseract-ocr
```

### Step 2: Verify Installation

```bash
cd api
source venv/bin/activate
python brochure_parser.py
```

You should see:
```
* Running on http://127.0.0.1:5001
```

### Step 3: Update `.env` File

Your `.env` should have:
```bash
VITE_BROCHURE_API_URL=http://localhost:5001
```

**That's it!** You're ready to upload brochures.

## 📖 How to Use

### Method 1: Upload Brochure Button

1. Go to Admin Panel (`/admin`)
2. Click **"Upload Brochure"** button (top right)
3. Upload your PDF or image file
4. Click "Extract Data from Brochure"
5. Review extracted data
6. Click "Use This Data"
7. Complete any missing fields
8. Submit!

### Method 2: Manual Entry

Still prefer manual entry? Use the **"Add Manually"** button as before.

## 🎯 What Gets Extracted

### Automatically Detected:

✅ **Basic Info:**
- Project name
- Developer/Builder name
- Location/Address
- RERA registration number

✅ **Plot Details:**
- Number of plots
- Total project size (acres)
- Plot size range (sq ft)

✅ **Pricing:**
- Starting price
- Price range
- Price per sq ft (if mentioned)

✅ **Property Details:**
- FSI
- Land ownership type (Freehold/Leasehold)
- Inventory status

✅ **Amenities:**
- Club house
- Swimming pool
- Gym/Gymnasium
- Garden/Park
- Security (24/7)
- And more...

✅ **Connectivity:**
- Nearest highway/expressway
- Schools, hospitals, markets

### Fields You May Need to Complete:

⚠️ **Usually needs manual input:**
- Latitude/Longitude coordinates
- Distance from Pune
- Exact pricing (if not clear in brochure)
- Project images URLs

## 💡 Tips for Best Results

### ✅ Good Brochures:
- Clear, high-resolution PDF or images
- Text is readable (not hand-written)
- Standard project brochure format
- Contains RERA number prominently
- Lists amenities and prices clearly

### ❌ Avoid:
- Blurry or low-quality scans
- Hand-written notes
- Heavily stylized fonts
- Images with poor lighting

## 🔧 Running the APIs

### Option 1: Run All Services Together

```bash
npm run dev:all
```

This starts:
- Frontend (port 5173)
- RERA Verification API (port 5000)
- Brochure Parser API (port 5001)

### Option 2: Run Separately

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - RERA API:**
```bash
npm run dev:rera
```

**Terminal 3 - Brochure Parser:**
```bash
npm run dev:brochure
```

### Option 3: Just Brochure Parser

```bash
cd api
source venv/bin/activate
python brochure_parser.py
```

## 🧪 Testing the Feature

### Test with Sample Brochure:

1. Find any real estate brochure (PDF or image)
2. Go to Admin → Upload Brochure
3. Upload the file
4. Click "Extract Data"
5. Review results

### Confidence Score:

After extraction, you'll see a **confidence score** (0-100%):
- **80-100%**: Excellent extraction
- **60-80%**: Good, review carefully
- **<60%**: May need manual corrections

## 📋 API Endpoints

### POST /api/parse-brochure

Upload and parse a brochure file.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: File upload (PDF/PNG/JPG)

**Response:**
```json
{
  "success": true,
  "data": {
    "name": "Project Name",
    "developer": "Builder Name",
    "reraNumber": "P52100000001",
    "location": "Pune, Maharashtra",
    "amenities": ["Club House", "Swimming Pool"],
    "_extraction_confidence": 85.5
  },
  "message": "Brochure parsed successfully"
}
```

### GET /api/parse-brochure/health

Check API health and capabilities.

**Response:**
```json
{
  "status": "healthy",
  "pdf_support": true,
  "ocr_support": true
}
```

## 🚨 Troubleshooting

### Issue: "OCR not available"

**Solution:**
```bash
# macOS
brew install tesseract

# Ubuntu/Debian
sudo apt-get install tesseract-ocr

# Then reinstall Python packages
pip install pillow pytesseract
```

### Issue: "PDF parsing not available"

**Solution:**
```bash
pip install PyPDF2
```

### Issue: Can't extract text from image

**Possible causes:**
- Image quality is too low
- Text is hand-written
- Tesseract not installed

**Solutions:**
1. Use a clearer, higher resolution image
2. Try the PDF version if available
3. Install Tesseract OCR (see above)

### Issue: Low confidence score

**What to do:**
- Review all extracted fields carefully
- Fill in missing information manually
- Consider using a clearer brochure

### Issue: API not starting

**Check:**
```bash
cd api
source venv/bin/activate
python brochure_parser.py
```

Look for error messages. Common issues:
- Missing dependencies → Run `pip install -r requirements_brochure.txt`
- Port 5001 in use → Kill the process or change port

## 🎨 UI Features

### Upload Dialog:
- Drag & drop support
- File type validation (PDF, PNG, JPG only)
- File size limit (10MB max)
- Progress indicators

### Results Display:
- Confidence score badge
- Summary of extracted fields
- "Use This Data" / "Try Another File" options
- Data preview before applying

### Form Integration:
- Extracted data pre-fills form
- Existing data is preserved if field is empty
- Can switch between brochure and manual entry
- All fields remain editable

## 📊 Extraction Patterns

### RERA Number Detection:
```
✅ "RERA No: P52100000001"
✅ "RERA Registration: P52100000001"
✅ "P52100000001"
```

### Price Detection:
```
✅ "₹45 Lakhs onwards"
✅ "Price: ₹45L to ₹75L"
✅ "Starting from ₹45,00,000"
```

### Plot Size Detection:
```
✅ "1250 to 2500 sq ft"
✅ "Plot Size: 1250-2500 sqft"
✅ "1250 SQ.FT - 2500 SQ.FT"
```

### Amenities Detection:
```
✅ "Club House"
✅ "Swimming Pool"
✅ "24/7 Security"
✅ "Children's Play Area"
```

## 🔐 Security Notes

- Files are processed in-memory (not saved to disk)
- Only PDF and image files accepted
- 10MB file size limit enforced
- Uploaded files are not stored permanently

## 🚀 Future Enhancements

Potential improvements:
1. Support for more file formats (DOCX, etc.)
2. Batch processing (multiple brochures at once)
3. Machine learning for better extraction
4. Auto-geocoding (lat/lng from address)
5. Image extraction from brochure
6. Historical brochure storage

## 📚 Technical Stack

- **Backend:** Flask (Python)
- **PDF Parsing:** PyPDF2
- **OCR:** Tesseract + PIL/Pillow
- **Text Extraction:** Regex patterns
- **Frontend:** React + TypeScript
- **File Upload:** HTML5 File API

## 🎓 Examples

### Example 1: Perfect Extraction

**Input:** Clear PDF with all details

**Output:**
```
Confidence: 92%
✅ Name: "Green Valley Plots"
✅ Developer: "ABC Developers"
✅ RERA: "P52100012345"
✅ Location: "Wagholi, Pune"
✅ Price: "₹45L - ₹75L"
✅ Amenities: 8 found
```

### Example 2: Partial Extraction

**Input:** Image scan with some blur

**Output:**
```
Confidence: 65%
✅ Name: "Green Valley Plots"
✅ RERA: "P52100012345"
⚠️ Price: Not detected
⚠️ Location: Partially extracted
```

**Action:** Review and complete missing fields manually.

## ✅ Checklist

- [ ] Installed Python dependencies
- [ ] Installed Tesseract OCR (for images)
- [ ] Brochure Parser API running on port 5001
- [ ] Added `VITE_BROCHURE_API_URL` to `.env`
- [ ] Restarted frontend dev server
- [ ] Tested with sample brochure
- [ ] Verified extracted data accuracy

## 🆘 Support

### Common Questions:

**Q: Can I still add properties manually?**
A: Yes! Use the "Add Manually" button.

**Q: Does it work with all brochures?**
A: Works best with clear, standard brochures. Quality affects accuracy.

**Q: Is my data stored?**
A: No, files are processed in-memory and not saved.

**Q: Can I edit extracted data?**
A: Yes! All fields remain fully editable after extraction.

**Q: What if extraction fails?**
A: Fall back to manual entry using "Add Manually".

## 📞 Need Help?

- Check [START_HERE.md](./START_HERE.md) for general setup
- API issues? See [api/README.md](./api/README.md)
- RERA verification? See [RERA_VERIFICATION_SETUP.md](./RERA_VERIFICATION_SETUP.md)

---

**You're all set!** Upload a brochure and watch the magic happen! ✨📄
