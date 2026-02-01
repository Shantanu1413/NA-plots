-- Create properties table
CREATE TABLE IF NOT EXISTS properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  developer TEXT NOT NULL,
  location TEXT NOT NULL,
  rera_number TEXT NOT NULL,
  rera_verified BOOLEAN DEFAULT false,
  number_of_plots TEXT NOT NULL,
  total_project_size TEXT NOT NULL,
  plot_size_start TEXT NOT NULL,
  plot_size_end TEXT NOT NULL,
  price_start BIGINT NOT NULL,
  price_end BIGINT NOT NULL,
  price_per_sq_ft NUMERIC NOT NULL,
  inventory_available TEXT NOT NULL,
  land_ownership_type TEXT NOT NULL,
  fsi NUMERIC NOT NULL,
  latitude NUMERIC NOT NULL,
  longitude NUMERIC NOT NULL,
  distance_from_pune NUMERIC NOT NULL,
  images TEXT[] DEFAULT '{}',
  amenities TEXT[] DEFAULT '{}',
  connectivity JSONB NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_properties_rera_verified ON properties(rera_verified);
CREATE INDEX IF NOT EXISTS idx_properties_location ON properties(location);
CREATE INDEX IF NOT EXISTS idx_properties_developer ON properties(developer);
CREATE INDEX IF NOT EXISTS idx_properties_price_start ON properties(price_start);
CREATE INDEX IF NOT EXISTS idx_properties_distance ON properties(distance_from_pune);

-- Enable Row Level Security
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read properties
CREATE POLICY "Anyone can view properties"
  ON properties
  FOR SELECT
  TO public
  USING (true);

-- Policy: Only authenticated users can insert properties
CREATE POLICY "Authenticated users can insert properties"
  ON properties
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policy: Only authenticated users can update properties
CREATE POLICY "Authenticated users can update properties"
  ON properties
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy: Only authenticated users can delete properties
CREATE POLICY "Authenticated users can delete properties"
  ON properties
  FOR DELETE
  TO authenticated
  USING (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_properties_updated_at
  BEFORE UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
