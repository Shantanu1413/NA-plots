# Image Extraction from Brochures

## Overview

The brochure upload feature now automatically extracts images from uploaded PDFs and image files. These images are displayed in the admin panel and can be used directly for property listings.

## How It Works

### For PDF Files:
1. **Image Detection**: The system scans each page of the PDF for embedded images
2. **Format Support**: Extracts both JPEG (`/DCTDecode`) and PNG-like (`/FlateDecode`) images
3. **Conversion**: All images are converted to base64-encoded data URIs for easy storage and display
4. **Limit**: Up to 10 images are extracted to avoid memory issues

### For Image Files (PNG, JPG, JPEG):
1. **Direct Inclusion**: The uploaded image itself is included in the extracted data
2. **Format Preservation**: Original image format is maintained
3. **Base64 Encoding**: Image is converted to base64 for storage

## Technical Implementation

### Backend (Python API)

**New Function**: `extract_images_from_pdf(pdf_file)`

```python
# Located in: api/brochure_parser.py

def extract_images_from_pdf(pdf_file):
    """Extract images from PDF file and return as base64 encoded strings"""
    images = []
    pdf_reader = PdfReader(pdf_file)

    for page in pdf_reader.pages:
        # Scan for XObject images
        if '/XObject' in page['/Resources']:
            x_objects = page['/Resources']['/XObject'].get_object()

            for obj_name in x_objects:
                obj = x_objects[obj_name]

                if obj['/Subtype'] == '/Image':
                    # Extract and encode image
                    # Handle JPEG and PNG formats
                    # Return as data URI

    return images[:10]  # Limit to 10 images
```

**API Response Updated**:

```json
{
  "success": true,
  "data": {
    "name": "Project Name",
    "developer": "Developer Name",
    ...
    "images": [
      "data:image/jpeg;base64,/9j/4AAQSkZJRg...",
      "data:image/png;base64,iVBORw0KGgoAAAANSUh..."
    ]
  },
  "images_count": 2,
  "message": "Brochure parsed successfully"
}
```

### Frontend (React/TypeScript)

**Updated Component**: `src/components/BrochureUpload.tsx`

Added image preview section:

```tsx
{parseResult.data.images.length > 0 && (
  <div className="p-4 bg-muted rounded-lg space-y-2">
    <p className="text-sm font-semibold">Extracted Images:</p>
    <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
      {parseResult.data.images.map((img, idx) => (
        <div key={idx} className="relative aspect-video bg-background rounded overflow-hidden border">
          <img
            src={img}
            alt={`Extracted ${idx + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  </div>
)}
```

**Admin Panel Integration**: `src/pages/Admin.tsx`

The `handleBrochureDataExtracted` function now includes:

```typescript
// Set images if extracted
if (data.images && data.images.length > 0) {
  setImages(data.images);
}
```

## User Experience

### Workflow:

1. **Upload Brochure**: User uploads a PDF or image in the admin panel
2. **Automatic Extraction**: System extracts text AND images
3. **Preview**: User sees extracted images in a grid preview
4. **Image Count**: Display shows "X images extracted"
5. **Use Data**: When user clicks "Use This Data", images are automatically added to the property form
6. **Submit**: Images are saved with the property

### Visual Feedback:

```
┌─────────────────────────────────────┐
│ Extracted Fields:        75% Confidence │
├─────────────────────────────────────┤
│ Name: ABC Gardens                   │
│ Developer: XYZ Developers           │
│ RERA: P52100012345                  │
│ Location: Pune                      │
│ Amenities: 8 found                  │
│ Images: 5 extracted                 │ ← New!
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ Extracted Images:                   │
│ ┌───┐ ┌───┐ ┌───┐                  │
│ │ 1 │ │ 2 │ │ 3 │                  │ ← Preview Grid
│ └───┘ └───┘ └───┘                  │
│ ┌───┐ ┌───┐                        │
│ │ 4 │ │ 5 │                        │
│ └───┘ └───┘                        │
└─────────────────────────────────────┘
```

## Supported Image Formats

### From PDFs:
- ✅ JPEG images (`/DCTDecode` filter)
- ✅ PNG-like images (`/FlateDecode` filter)
- ✅ RGB color space
- ✅ Grayscale images

### Direct Upload:
- ✅ PNG files
- ✅ JPG/JPEG files
- ✅ TIFF files
- ✅ BMP files

## Configuration

No additional configuration needed! The feature works automatically when:

1. **Python Dependencies Installed**:
   ```bash
   cd api
   source venv/bin/activate
   pip install -r requirements_brochure.txt
   ```

2. **Brochure Parser API Running**:
   ```bash
   npm run dev:brochure
   # or
   npm run dev:all
   ```

## Limitations

1. **Maximum Images**: Limited to 10 images per brochure (configurable in code)
2. **File Size**: Overall brochure must be under 10MB
3. **Image Quality**: Extracted image quality depends on the original PDF quality
4. **Format Support**: Only standard PDF image formats are supported
5. **Memory**: Large images may be automatically compressed

## Troubleshooting

### No Images Extracted from PDF

**Possible Causes:**
- PDF contains no embedded images
- Images are vector graphics (not supported)
- Images use unsupported compression format

**Solution:**
- Check if PDF actually contains bitmap images
- Try converting PDF pages to images first
- Manually add images after data extraction

### Images Look Corrupted

**Possible Cause:**
- Incorrect color space detection
- Complex image format

**Solution:**
- Use a clearer/simpler PDF
- Extract images manually using a PDF editor
- Upload images separately after extraction

### Large File Errors

**Possible Cause:**
- Brochure has high-resolution images
- Multiple large images

**Solution:**
- Compress PDF before uploading
- Use lower resolution brochure
- Extract fewer images (modify limit in code)

## Code Modifications

### Change Image Limit

In `api/brochure_parser.py`, line ~108:

```python
# Change from 10 to your desired limit
return images[:10]  # Limit to first 10 images
```

### Adjust Image Quality

For PNG images being reconstructed from `/FlateDecode`:

```python
# In extract_images_from_pdf function
img.save(buffer, format='PNG', quality=85, optimize=True)
```

## Testing

### Test Cases:

1. **PDF with Multiple Images**
   - Upload a multi-page PDF with various images
   - Verify all images are extracted (up to 10)
   - Check image quality in preview

2. **Single Image Upload**
   - Upload a JPG/PNG file
   - Verify the image itself is included
   - Check correct format detection

3. **PDF Without Images**
   - Upload text-only PDF
   - Should extract text successfully
   - Images array should be empty (not an error)

4. **Mixed Content PDF**
   - PDF with text, images, and graphics
   - Should extract both text and images
   - Vector graphics are ignored (expected)

## Benefits

### For Users:
- ✅ **Time Saving**: No need to manually extract and upload images
- ✅ **Convenience**: One-click extraction of everything
- ✅ **Accuracy**: Direct extraction preserves original quality
- ✅ **Preview**: See images before committing

### For Administrators:
- ✅ **Automation**: Reduces manual data entry
- ✅ **Consistency**: All brochure content captured
- ✅ **Efficiency**: Faster property listing creation
- ✅ **Quality Control**: Review images during extraction

## API Reference

### Extract Images Endpoint

**Endpoint**: `POST /api/parse-brochure`

**Request**:
```
Content-Type: multipart/form-data
file: [PDF or Image file]
```

**Response**:
```json
{
  "success": true,
  "data": {
    "name": "string",
    "developer": "string",
    ...
    "images": ["string[]"]  // Base64 data URIs
  },
  "images_count": "number",
  "extracted_text": "string",
  "message": "string"
}
```

### Image Data Format

Extracted images are returned as base64-encoded data URIs:

```
data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAA...
data:image/png;base64,iVBORw0KGgoAAAANSUhEU...
```

These can be:
- Displayed directly in `<img>` tags
- Stored in database as text
- Uploaded to cloud storage
- Used as-is in HTML/React

## Future Enhancements

Potential improvements:

1. **Cloud Upload**: Automatically upload extracted images to cloud storage (S3, Cloudinary)
2. **Image Recognition**: Use AI to identify image types (exterior, floor plan, amenities)
3. **Smart Selection**: Automatically select best images based on quality/relevance
4. **Image Enhancement**: Auto-enhance/crop/optimize extracted images
5. **OCR on Images**: Extract text from images separately for better data extraction
6. **Thumbnail Generation**: Create thumbnails for faster preview
7. **Image Tagging**: Allow users to tag/categorize extracted images

## Summary

The image extraction feature seamlessly integrates with the existing brochure upload functionality, providing users with a complete automated solution for property listing creation. All images are extracted, previewed, and ready to use with no manual intervention required.

---

**Related Documentation:**
- [BROCHURE_UPLOAD_GUIDE.md](./BROCHURE_UPLOAD_GUIDE.md) - Complete brochure upload guide
- [BROCHURE_UPLOAD_QUICKSTART.md](./BROCHURE_UPLOAD_QUICKSTART.md) - Quick start guide
- [FEATURES_SUMMARY.md](./FEATURES_SUMMARY.md) - All features overview
