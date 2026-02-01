#!/usr/bin/env python3
"""
Brochure Parser API
Extracts project details from uploaded brochure PDFs or images using OCR and AI
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import re
import base64
from io import BytesIO
try:
    from PIL import Image
    import pytesseract
    OCR_AVAILABLE = True
except ImportError:
    OCR_AVAILABLE = False

try:
    import PyPDF2
    from PyPDF2 import PdfReader
    PDF_AVAILABLE = True
except ImportError:
    PDF_AVAILABLE = False

app = Flask(__name__)
CORS(app)


def extract_text_from_pdf(pdf_file):
    """Extract text from PDF file"""
    if not PDF_AVAILABLE:
        raise ImportError("PyPDF2 not installed. Run: pip install PyPDF2")

    try:
        pdf_reader = PyPDF2.PdfReader(pdf_file)
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text() + "\n"
        return text
    except Exception as e:
        print(f"Error extracting text from PDF: {e}")
        return ""


def extract_images_from_pdf(pdf_file):
    """Extract images from PDF file and return as base64 encoded strings"""
    if not PDF_AVAILABLE or not OCR_AVAILABLE:
        return []

    images = []
    try:
        pdf_reader = PdfReader(pdf_file)

        for page_num, page in enumerate(pdf_reader.pages):
            if '/XObject' in page['/Resources']:
                x_objects = page['/Resources']['/XObject'].get_object()

                for obj_name in x_objects:
                    obj = x_objects[obj_name]

                    if obj['/Subtype'] == '/Image':
                        try:
                            # Get image data
                            if '/Filter' in obj:
                                filter_type = obj['/Filter']

                                if filter_type == '/DCTDecode':  # JPEG
                                    data = obj.get_data()
                                    # Convert to base64
                                    img_base64 = base64.b64encode(data).decode('utf-8')
                                    images.append(f"data:image/jpeg;base64,{img_base64}")

                                elif filter_type == '/FlateDecode':  # PNG-like
                                    # Try to reconstruct the image
                                    size = (obj['/Width'], obj['/Height'])
                                    data = obj.get_data()

                                    # Determine color mode
                                    if '/ColorSpace' in obj:
                                        color_space = str(obj['/ColorSpace'])
                                        if 'DeviceRGB' in color_space:
                                            mode = 'RGB'
                                        elif 'DeviceGray' in color_space:
                                            mode = 'L'
                                        else:
                                            mode = 'RGB'
                                    else:
                                        mode = 'RGB'

                                    try:
                                        img = Image.frombytes(mode, size, data)
                                        # Convert to base64
                                        buffer = BytesIO()
                                        img.save(buffer, format='PNG')
                                        img_base64 = base64.b64encode(buffer.getvalue()).decode('utf-8')
                                        images.append(f"data:image/png;base64,{img_base64}")
                                    except Exception as img_error:
                                        print(f"Could not process image: {img_error}")
                                        continue

                        except Exception as e:
                            print(f"Error extracting image from page {page_num}: {e}")
                            continue

        # Limit to first 10 images to avoid memory issues
        return images[:10]

    except Exception as e:
        print(f"Error extracting images from PDF: {e}")
        return []


def extract_text_from_image(image_file):
    """Extract text from image using OCR"""
    if not OCR_AVAILABLE:
        raise ImportError("PIL or pytesseract not installed. Run: pip install pillow pytesseract")

    try:
        image = Image.open(image_file)
        text = pytesseract.image_to_string(image)
        return text
    except Exception as e:
        print(f"Error extracting text from image: {e}")
        return ""


def parse_project_data(text):
    """
    Parse project data from extracted text
    Uses regex and keyword matching to extract structured data
    """
    data = {
        "name": "",
        "developer": "",
        "location": "",
        "reraNumber": "",
        "numberOfPlots": "",
        "totalProjectSize": "",
        "plotSizeStart": "",
        "plotSizeEnd": "",
        "priceStart": "",
        "priceEnd": "",
        "pricePerSqFt": "",
        "inventoryAvailable": "",
        "landOwnershipType": "",
        "fsi": "",
        "latitude": "",
        "longitude": "",
        "distanceFromPune": "",
        "description": "",
        "nearestHighway": "",
        "nearestSchool": "",
        "nearestHospital": "",
        "nearestMarket": "",
        "amenities": [],
        "images": []
    }

    # Convert to uppercase for case-insensitive matching
    text_upper = text.upper()

    # Extract RERA Number
    rera_patterns = [
        r'RERA\s*(?:NO|NUMBER|REG|REGISTRATION)?[:\s]*([A-Z]\d{11,14})',
        r'RERA[:\s]*([A-Z]\d{11,14})',
        r'([A-Z]\d{11,14})',  # Generic pattern
    ]
    for pattern in rera_patterns:
        match = re.search(pattern, text_upper)
        if match:
            data["reraNumber"] = match.group(1)
            break

    # Extract Project Name (usually at the beginning or after "PROJECT")
    name_patterns = [
        r'PROJECT\s*NAME[:\s]*([A-Z\s]+)',
        r'^([A-Z\s]{3,50})',  # First line if all caps
    ]
    for pattern in name_patterns:
        match = re.search(pattern, text_upper)
        if match:
            potential_name = match.group(1).strip()
            if len(potential_name) > 3 and len(potential_name) < 100:
                data["name"] = potential_name.title()
                break

    # Extract Developer/Builder
    developer_keywords = ['DEVELOPER', 'BUILDER', 'PROMOTER', 'BY']
    for keyword in developer_keywords:
        pattern = f'{keyword}[:\s]*([A-Z][A-Za-z\s&.]+?)(?:\n|,|$)'
        match = re.search(pattern, text_upper)
        if match:
            data["developer"] = match.group(1).strip().title()
            break

    # Extract Location
    location_keywords = ['LOCATION', 'ADDRESS', 'AT', 'NEAR']
    for keyword in location_keywords:
        pattern = f'{keyword}[:\s]*([A-Za-z\s,.-]+?)(?:\n|RERA|PROJECT)'
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            data["location"] = match.group(1).strip()
            break

    # Extract Plot Sizes
    plot_size_pattern = r'(\d+)\s*(?:TO|-)\s*(\d+)\s*(?:SQ\.?\s*FT|SQFT|SQ\s*FT)'
    match = re.search(plot_size_pattern, text_upper)
    if match:
        data["plotSizeStart"] = f"{match.group(1)} sq ft"
        data["plotSizeEnd"] = f"{match.group(2)} sq ft"

    # Extract Price Range
    price_patterns = [
        r'₹\s*(\d+(?:\.\d+)?)\s*(?:LAKH?|L)\s*(?:TO|-|ONWARDS)',
        r'PRICE[:\s]*₹\s*(\d+(?:\.\d+)?)',
        r'(\d+(?:\.\d+)?)\s*(?:LAKH?|L)\s*ONWARDS',
    ]
    for pattern in price_patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            price_in_lakhs = float(match.group(1))
            data["priceStart"] = str(int(price_in_lakhs * 100000))
            # Estimate end price as 1.5x start price if not found
            data["priceEnd"] = str(int(price_in_lakhs * 150000))
            break

    # Extract Total Project Size
    project_size_pattern = r'(?:PROJECT\s*SIZE|TOTAL\s*AREA)[:\s]*(\d+(?:\.\d+)?)\s*(?:ACRES?|AC)'
    match = re.search(project_size_pattern, text_upper)
    if match:
        data["totalProjectSize"] = f"{match.group(1)} acres"

    # Extract Number of Plots
    plots_pattern = r'(\d+)\s*(?:PLOTS?|UNITS?)'
    match = re.search(plots_pattern, text_upper)
    if match:
        data["numberOfPlots"] = match.group(1)

    # Extract FSI
    fsi_pattern = r'FSI[:\s]*(\d+(?:\.\d+)?)'
    match = re.search(fsi_pattern, text_upper)
    if match:
        data["fsi"] = match.group(1)

    # Extract Land Ownership
    if 'FREEHOLD' in text_upper:
        data["landOwnershipType"] = "Freehold"
    elif 'LEASEHOLD' in text_upper:
        data["landOwnershipType"] = "Leasehold"

    # Extract Amenities
    amenity_keywords = [
        'CLUB HOUSE', 'CLUBHOUSE', 'SWIMMING POOL', 'GYM', 'GYMNASIUM',
        'GARDEN', 'PARK', 'PLAYGROUND', 'SECURITY', '24/7 SECURITY',
        'WATER SUPPLY', 'POWER BACKUP', 'PARKING', 'JOGGING TRACK',
        'CHILDREN PLAY AREA', 'SPORTS FACILITY', 'TEMPLE', 'COMMUNITY HALL'
    ]
    found_amenities = []
    for amenity in amenity_keywords:
        if amenity in text_upper:
            found_amenities.append(amenity.title())

    data["amenities"] = list(set(found_amenities))  # Remove duplicates

    # Extract connectivity info
    if 'HIGHWAY' in text_upper or 'EXPRESSWAY' in text_upper:
        highway_pattern = r'(?:NEAR|FROM)\s*([A-Z\s-]+(?:HIGHWAY|EXPRESSWAY))'
        match = re.search(highway_pattern, text_upper)
        if match:
            data["nearestHighway"] = match.group(1).strip().title()

    # Set default description if not found
    if not data["description"]:
        data["description"] = "Property details extracted from brochure. Please review and update."

    # Add metadata
    data["_extraction_confidence"] = calculate_confidence(data)
    data["_extracted_text_length"] = len(text)

    return data


def calculate_confidence(data):
    """Calculate confidence score based on extracted fields"""
    total_fields = 0
    filled_fields = 0

    important_fields = ["name", "reraNumber", "location", "developer"]

    for field, value in data.items():
        if field.startswith("_"):
            continue
        total_fields += 1
        if value and value != [] and value != "":
            filled_fields += 1

    confidence = (filled_fields / total_fields) * 100

    # Bonus points for important fields
    for field in important_fields:
        if data.get(field):
            confidence += 5

    return min(confidence, 100)


@app.route('/api/parse-brochure', methods=['POST'])
def parse_brochure():
    """
    API endpoint to parse brochure and extract project data
    Accepts: PDF or image files
    Returns: Structured project data
    """
    try:
        if 'file' not in request.files:
            return jsonify({
                'error': 'No file provided',
                'success': False
            }), 400

        file = request.files['file']

        if file.filename == '':
            return jsonify({
                'error': 'No file selected',
                'success': False
            }), 400

        # Determine file type
        filename = file.filename.lower()
        file_content = file.read()
        file.seek(0)  # Reset file pointer

        extracted_text = ""
        extracted_images = []

        if filename.endswith('.pdf'):
            if not PDF_AVAILABLE:
                return jsonify({
                    'error': 'PDF parsing not available. Install PyPDF2.',
                    'success': False
                }), 500
            extracted_text = extract_text_from_pdf(BytesIO(file_content))
            # Extract images from PDF
            file.seek(0)  # Reset file pointer
            extracted_images = extract_images_from_pdf(BytesIO(file_content))

        elif filename.endswith(('.png', '.jpg', '.jpeg', '.tiff', '.bmp')):
            if not OCR_AVAILABLE:
                return jsonify({
                    'error': 'OCR not available. Install pillow and pytesseract.',
                    'success': False
                }), 500
            extracted_text = extract_text_from_image(BytesIO(file_content))
            # For image files, include the image itself
            img_base64 = base64.b64encode(file_content).decode('utf-8')
            # Determine image format from filename
            if filename.endswith('.png'):
                extracted_images = [f"data:image/png;base64,{img_base64}"]
            elif filename.endswith(('.jpg', '.jpeg')):
                extracted_images = [f"data:image/jpeg;base64,{img_base64}"]
            else:
                extracted_images = [f"data:image/{filename.split('.')[-1]};base64,{img_base64}"]

        else:
            return jsonify({
                'error': 'Unsupported file format. Use PDF or image files.',
                'success': False
            }), 400

        if not extracted_text or len(extracted_text) < 50:
            return jsonify({
                'error': 'Could not extract meaningful text from file',
                'success': False,
                'extracted_text': extracted_text
            }), 400

        # Parse the extracted text
        project_data = parse_project_data(extracted_text)

        # Add extracted images to project data
        project_data["images"] = extracted_images

        return jsonify({
            'success': True,
            'data': project_data,
            'extracted_text': extracted_text[:500],  # First 500 chars for debugging
            'images_count': len(extracted_images),
            'message': 'Brochure parsed successfully'
        }), 200

    except Exception as e:
        print(f"Error in parse_brochure: {str(e)}")
        return jsonify({
            'error': f'Server error: {str(e)}',
            'success': False
        }), 500


@app.route('/api/parse-brochure/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'pdf_support': PDF_AVAILABLE,
        'ocr_support': OCR_AVAILABLE
    }), 200


if __name__ == '__main__':
    # Check dependencies
    if not PDF_AVAILABLE:
        print("⚠️  Warning: PyPDF2 not installed. PDF parsing will not work.")
        print("   Install with: pip install PyPDF2")

    if not OCR_AVAILABLE:
        print("⚠️  Warning: PIL/pytesseract not installed. Image OCR will not work.")
        print("   Install with: pip install pillow pytesseract")

    # Run on port 5001 (different from RERA API on 5000)
    app.run(host='0.0.0.0', port=5001, debug=True)
