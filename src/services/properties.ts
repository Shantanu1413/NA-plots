import { supabase } from '@/integrations/supabase/client';
import type { Project } from '@/data/mockProjects';

// Database row type matching our properties table
export interface PropertyRow {
  id: string;
  name: string;
  developer: string;
  location: string;
  rera_number: string;
  rera_verified: boolean;
  number_of_plots: string;
  total_project_size: string;
  plot_size_start: string;
  plot_size_end: string;
  price_start: number;
  price_end: number;
  price_per_sq_ft: number;
  inventory_available: string;
  land_ownership_type: string;
  fsi: number;
  latitude: number;
  longitude: number;
  distance_from_pune: number;
  images: string[];
  amenities: string[];
  connectivity: {
    nearestHighway: string;
    nearestSchool: string;
    nearestHospital: string;
    nearestMarket: string;
  };
  description: string;
  created_at?: string;
  updated_at?: string;
}

// Convert database row to Project type
function dbRowToProject(row: PropertyRow): Project {
  return {
    id: row.id,
    name: row.name,
    developer: row.developer,
    location: row.location,
    reraNumber: row.rera_number,
    reraVerified: row.rera_verified,
    numberOfPlots: row.number_of_plots,
    totalProjectSize: row.total_project_size,
    plotSizeStart: row.plot_size_start,
    plotSizeEnd: row.plot_size_end,
    priceStart: row.price_start,
    priceEnd: row.price_end,
    pricePerSqFt: row.price_per_sq_ft,
    inventoryAvailable: row.inventory_available,
    landOwnershipType: row.land_ownership_type,
    fsi: row.fsi,
    latitude: row.latitude,
    longitude: row.longitude,
    distanceFromPune: row.distance_from_pune,
    images: row.images,
    amenities: row.amenities,
    connectivity: row.connectivity,
    description: row.description,
  };
}

// Convert Project type to database row
function projectToDbRow(project: Partial<Project>): Partial<PropertyRow> {
  const row: Partial<PropertyRow> = {};

  if (project.name !== undefined) row.name = project.name;
  if (project.developer !== undefined) row.developer = project.developer;
  if (project.location !== undefined) row.location = project.location;
  if (project.reraNumber !== undefined) row.rera_number = project.reraNumber;
  if (project.reraVerified !== undefined) row.rera_verified = project.reraVerified;
  if (project.numberOfPlots !== undefined) row.number_of_plots = project.numberOfPlots;
  if (project.totalProjectSize !== undefined) row.total_project_size = project.totalProjectSize;
  if (project.plotSizeStart !== undefined) row.plot_size_start = project.plotSizeStart;
  if (project.plotSizeEnd !== undefined) row.plot_size_end = project.plotSizeEnd;
  if (project.priceStart !== undefined) row.price_start = project.priceStart;
  if (project.priceEnd !== undefined) row.price_end = project.priceEnd;
  if (project.pricePerSqFt !== undefined) row.price_per_sq_ft = project.pricePerSqFt;
  if (project.inventoryAvailable !== undefined) row.inventory_available = project.inventoryAvailable;
  if (project.landOwnershipType !== undefined) row.land_ownership_type = project.landOwnershipType;
  if (project.fsi !== undefined) row.fsi = project.fsi;
  if (project.latitude !== undefined) row.latitude = project.latitude;
  if (project.longitude !== undefined) row.longitude = project.longitude;
  if (project.distanceFromPune !== undefined) row.distance_from_pune = project.distanceFromPune;
  if (project.images !== undefined) row.images = project.images;
  if (project.amenities !== undefined) row.amenities = project.amenities;
  if (project.connectivity !== undefined) row.connectivity = project.connectivity;
  if (project.description !== undefined) row.description = project.description;

  return row;
}

// Fetch all properties
export async function getAllProperties(): Promise<Project[]> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching properties:', error);
    throw error;
  }

  return (data as PropertyRow[]).map(dbRowToProject);
}

// Fetch a single property by ID
export async function getPropertyById(id: string): Promise<Project | null> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      // Not found
      return null;
    }
    console.error('Error fetching property:', error);
    throw error;
  }

  return dbRowToProject(data as PropertyRow);
}

// Create a new property
export async function createProperty(project: Omit<Project, 'id'>): Promise<Project> {
  const dbRow = projectToDbRow(project);

  const { data, error } = await supabase
    .from('properties')
    .insert(dbRow)
    .select()
    .single();

  if (error) {
    console.error('Error creating property:', error);
    throw error;
  }

  return dbRowToProject(data as PropertyRow);
}

// Update an existing property
export async function updateProperty(id: string, project: Partial<Project>): Promise<Project> {
  const dbRow = projectToDbRow(project);

  const { data, error } = await supabase
    .from('properties')
    .update(dbRow)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating property:', error);
    throw error;
  }

  return dbRowToProject(data as PropertyRow);
}

// Delete a property
export async function deleteProperty(id: string): Promise<void> {
  const { error } = await supabase
    .from('properties')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting property:', error);
    throw error;
  }
}

// Search properties
export async function searchProperties(query: string): Promise<Project[]> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .or(`name.ilike.%${query}%,location.ilike.%${query}%,developer.ilike.%${query}%`)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error searching properties:', error);
    throw error;
  }

  return (data as PropertyRow[]).map(dbRowToProject);
}
