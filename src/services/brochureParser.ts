/**
 * Brochure Parser Service
 * Service to upload and parse project brochures (PDF/Images)
 */

// API base URL
const API_BASE_URL = import.meta.env.VITE_BROCHURE_API_URL || 'http://localhost:5001';

export interface ParsedProjectData {
  name: string;
  developer: string;
  location: string;
  reraNumber: string;
  numberOfPlots: string;
  totalProjectSize: string;
  plotSizeStart: string;
  plotSizeEnd: string;
  priceStart: string;
  priceEnd: string;
  pricePerSqFt: string;
  inventoryAvailable: string;
  landOwnershipType: string;
  fsi: string;
  latitude: string;
  longitude: string;
  distanceFromPune: string;
  description: string;
  nearestHighway: string;
  nearestSchool: string;
  nearestHospital: string;
  nearestMarket: string;
  amenities: string[];
  images: string[];
  _extraction_confidence?: number;
  _extracted_text_length?: number;
}

export interface BrochureParseResponse {
  success: boolean;
  data?: ParsedProjectData;
  extracted_text?: string;
  message: string;
  error?: string;
}

/**
 * Upload and parse a brochure file (PDF or image)
 * @param file - The brochure file to parse
 * @returns Promise with parsed project data
 */
export async function parseBrochure(file: File): Promise<BrochureParseResponse> {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/api/parse-brochure`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to parse brochure');
    }

    const data: BrochureParseResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error parsing brochure:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to parse brochure',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Check if the brochure parser API is healthy
 * @returns Promise<boolean>
 */
export async function checkBrochureParserHealth(): Promise<{
  status: string;
  pdf_support: boolean;
  ocr_support: boolean;
}> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/parse-brochure/health`, {
      method: 'GET',
    });

    if (!response.ok) {
      return { status: 'unhealthy', pdf_support: false, ocr_support: false };
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Brochure parser API health check failed:', error);
    return { status: 'unhealthy', pdf_support: false, ocr_support: false };
  }
}
