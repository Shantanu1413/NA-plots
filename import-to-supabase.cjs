/**
 * Supabase Import Script
 *
 * This script imports all projects from mockProjects.ts into Supabase database
 * Run with: node import-to-supabase.cjs
 */

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Read environment variables from .env file manually
const envPath = path.join(__dirname, '.env');
let supabaseUrl, supabaseAnonKey;

if (fs.existsSync(envPath)) {
  const envFile = fs.readFileSync(envPath, 'utf8');
  const envVars = {};
  envFile.split('\n').forEach(line => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
      envVars[match[1].trim()] = match[2].trim();
    }
  });
  supabaseUrl = envVars.VITE_SUPABASE_URL;
  supabaseAnonKey = envVars.VITE_SUPABASE_ANON_KEY;
}

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Error: Missing Supabase credentials');
  console.error('Please ensure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set in .env file');
  process.exit(1);
}

// Create Supabase client
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Read and parse mockProjects.ts
const mockProjectsPath = path.join(__dirname, 'src', 'data', 'mockProjects.ts');
const tsContent = fs.readFileSync(mockProjectsPath, 'utf8');

// Extract project objects from TypeScript file
function parseProjects(content) {
  const projects = [];
  const projectBlocks = content.split('  {').slice(1);

  projectBlocks.forEach(block => {
    if (!block.includes('id:')) return;

    const extractValue = (field) => {
      const stringMatch = block.match(new RegExp(`${field}:\\s*"([^"]*)"`, 'i'));
      if (stringMatch) return stringMatch[1];

      const numberMatch = block.match(new RegExp(`${field}:\\s*([\\d.]+)`, 'i'));
      if (numberMatch) return parseFloat(numberMatch[1]);

      const boolMatch = block.match(new RegExp(`${field}:\\s*(true|false)`, 'i'));
      if (boolMatch) return boolMatch[1] === 'true';

      return null;
    };

    const extractArray = (field) => {
      const match = block.match(new RegExp(`${field}:\\s*\\[([^\\]]+)\\]`, 's'));
      if (!match) return [];
      return match[1]
        .split(',')
        .map(item => item.trim().replace(/^["']|["']$/g, ''))
        .filter(item => item && item !== '');
    };

    const extractImages = () => {
      const match = block.match(/images:\s*\[([\s\S]*?)\]/);
      if (!match) return [];
      return match[1]
        .split(',')
        .map(item => item.trim().replace(/^["']|["']$/g, ''))
        .filter(item => item && item !== '');
    };

    const extractConnectivity = () => {
      const connectivityMatch = block.match(/connectivity:\s*\{([^}]+)\}/s);
      if (!connectivityMatch) return {};

      const connContent = connectivityMatch[1];
      const extractField = (field) => {
        const match = connContent.match(new RegExp(`${field}:\\s*"([^"]*)"`, 'i'));
        return match ? match[1] : '';
      };

      return {
        nearestHighway: extractField('nearestHighway'),
        nearestSchool: extractField('nearestSchool'),
        nearestHospital: extractField('nearestHospital'),
        nearestMarket: extractField('nearestMarket')
      };
    };

    const originalId = extractValue('id');

    const project = {
      // Don't include id - let Supabase auto-generate UUID
      name: extractValue('name'),
      developer: extractValue('developer'),
      location: extractValue('location'),
      rera_number: extractValue('reraNumber'),
      rera_verified: extractValue('reraVerified'),
      number_of_plots: extractValue('numberOfPlots'),
      total_project_size: extractValue('totalProjectSize'),
      plot_size_start: extractValue('plotSizeStart'),
      plot_size_end: extractValue('plotSizeEnd'),
      price_start: extractValue('priceStart') || 0,
      price_end: extractValue('priceEnd') || 0,
      price_per_sq_ft: extractValue('pricePerSqFt') || 0,
      inventory_available: extractValue('inventoryAvailable'),
      land_ownership_type: extractValue('landOwnershipType'),
      fsi: extractValue('fsi'),
      latitude: extractValue('latitude'),
      longitude: extractValue('longitude'),
      distance_from_pune: extractValue('distanceFromPune'),
      images: extractImages(),
      amenities: extractArray('amenities'),
      connectivity: extractConnectivity(),
      description: extractValue('description')
    };

    if (originalId && project.name) {
      projects.push(project);
    }
  });

  return projects;
}

// Main import function
async function importProjects() {
  console.log('🚀 Starting Supabase import...\n');

  try {
    // Parse projects from TypeScript file
    console.log('📖 Reading projects from mockProjects.ts...');
    const projects = parseProjects(tsContent);
    console.log(`✅ Found ${projects.length} projects to import\n`);

    // Clear existing data (optional - uncomment if you want to start fresh)
    console.log('🗑️  Clearing existing data...');
    const { error: deleteError } = await supabase
      .from('properties')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all

    if (deleteError) {
      console.log('⚠️  Warning: Could not clear existing data:', deleteError.message);
    } else {
      console.log('✅ Existing data cleared\n');
    }

    // Import projects one by one
    console.log('📥 Importing projects...\n');
    let successCount = 0;
    let errorCount = 0;

    for (const project of projects) {
      const { data, error } = await supabase
        .from('properties')
        .insert([project])
        .select();

      if (error) {
        console.error(`❌ Failed to import "${project.name}":`, error.message);
        errorCount++;
      } else {
        console.log(`✅ Imported: ${project.name} (${project.rera_verified ? 'RERA Verified' : 'Non-RERA'})`);
        successCount++;
      }
    }

    console.log('\n' + '='.repeat(60));
    console.log('📊 IMPORT SUMMARY');
    console.log('='.repeat(60));
    console.log(`✅ Successfully imported: ${successCount} projects`);
    console.log(`❌ Failed to import: ${errorCount} projects`);
    console.log(`📈 Total projects in database: ${successCount}`);
    console.log('='.repeat(60) + '\n');

    if (successCount > 0) {
      console.log('🎉 Import completed successfully!');
      console.log('\n📝 Next steps:');
      console.log('1. Your database is now populated with all projects');
      console.log('2. The application will automatically fetch from database');
      console.log('3. Use the Admin panel to add/edit/delete projects');
      console.log('4. Visit http://localhost:8081/ to see your projects\n');
    }

  } catch (error) {
    console.error('❌ Import failed:', error);
    process.exit(1);
  }
}

// Run the import
importProjects();
