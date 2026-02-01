/**
 * RERA Verification Service
 * Service to verify RERA numbers against the official Maharashtra RERA website
 */

// API base URL - adjust this based on your deployment
const API_BASE_URL = import.meta.env.VITE_RERA_API_URL || 'http://localhost:5000';

export interface ReraProject {
  rera_id: string;
  name: string;
  promoter: string;
  state?: string;
  district?: string;
  pincode?: string;
  last_modified?: string;
}

export interface ReraVerificationResponse {
  verified: boolean;
  project: ReraProject | null;
  message: string;
  error?: string;
}

export interface ReraSearchResponse {
  projects: ReraProject[];
  count: number;
  message: string;
  error?: string;
}

/**
 * Verify a RERA number against the official RERA website
 * @param reraNumber - The RERA registration number to verify
 * @returns Promise with verification result
 */
export async function verifyReraNumber(reraNumber: string): Promise<ReraVerificationResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/verify-rera`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ reraNumber }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to verify RERA number');
    }

    const data: ReraVerificationResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error verifying RERA number:', error);
    return {
      verified: false,
      project: null,
      message: error instanceof Error ? error.message : 'Failed to verify RERA number',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Search for RERA projects by name or number
 * @param searchTerm - The search term (project name or RERA number)
 * @returns Promise with search results
 */
export async function searchReraProjects(searchTerm: string): Promise<ReraSearchResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/search-rera`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ searchTerm }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to search RERA projects');
    }

    const data: ReraSearchResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error searching RERA projects:', error);
    return {
      projects: [],
      count: 0,
      message: error instanceof Error ? error.message : 'Failed to search RERA projects',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Check if the RERA API is healthy
 * @returns Promise<boolean>
 */
export async function checkReraApiHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: 'GET',
    });

    if (!response.ok) {
      return false;
    }

    const data = await response.json();
    return data.status === 'healthy';
  } catch (error) {
    console.error('RERA API health check failed:', error);
    return false;
  }
}
