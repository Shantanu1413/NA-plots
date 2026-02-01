const fs = require('fs');

// Read the TypeScript file and extract project data
const tsContent = fs.readFileSync('./src/data/mockProjects.ts', 'utf8');

// Parse projects from the TS file (simple regex approach)
const projectsMatch = tsContent.match(/export const mockProjects: Project\[\] = \[([\s\S]*)\];/);

if (!projectsMatch) {
  console.error('Could not find projects array');
  process.exit(1);
}

// Create CSV header
const csvHeader = [
  'ID',
  'Name',
  'Developer',
  'Location',
  'RERA Number',
  'RERA Verified',
  'Number of Plots',
  'Total Project Size',
  'Plot Size Start',
  'Plot Size End',
  'Price Start (₹)',
  'Price End (₹)',
  'Price Per Sq Ft (₹)',
  'Inventory Available',
  'Land Ownership Type',
  'FSI',
  'Latitude',
  'Longitude',
  'Distance From Pune (km)',
  'Images Count',
  'Amenities Count',
  'Nearest Highway',
  'Nearest School',
  'Nearest Hospital',
  'Nearest Market',
  'Description'
].join(',');

// Simple project data extraction
const projects = [];
const projectBlocks = tsContent.split('  {').slice(1);

projectBlocks.forEach(block => {
  if (!block.includes('id:')) return;

  const extractValue = (field) => {
    const match = block.match(new RegExp(`${field}:\\s*"([^"]*)"`, 'i')) ||
                  block.match(new RegExp(`${field}:\\s*([^,\\n}]+)`, 'i'));
    return match ? match[1].trim() : '';
  };

  const extractArray = (field) => {
    const match = block.match(new RegExp(`${field}:\\s*\\[([^\\]]+)\\]`, 'i'));
    if (!match) return 0;
    return match[1].split(',').filter(item => item.trim()).length;
  };

  const extractNestedValue = (parent, field) => {
    const parentMatch = block.match(new RegExp(`${parent}:\\s*\\{([^}]+)\\}`, 'i'));
    if (!parentMatch) return '';
    const match = parentMatch[1].match(new RegExp(`${field}:\\s*"([^"]*)"`, 'i'));
    return match ? match[1] : '';
  };

  projects.push({
    id: extractValue('id'),
    name: extractValue('name'),
    developer: extractValue('developer'),
    location: extractValue('location'),
    reraNumber: extractValue('reraNumber'),
    reraVerified: extractValue('reraVerified'),
    numberOfPlots: extractValue('numberOfPlots'),
    totalProjectSize: extractValue('totalProjectSize'),
    plotSizeStart: extractValue('plotSizeStart'),
    plotSizeEnd: extractValue('plotSizeEnd'),
    priceStart: extractValue('priceStart'),
    priceEnd: extractValue('priceEnd'),
    pricePerSqFt: extractValue('pricePerSqFt'),
    inventoryAvailable: extractValue('inventoryAvailable'),
    landOwnershipType: extractValue('landOwnershipType'),
    fsi: extractValue('fsi'),
    latitude: extractValue('latitude'),
    longitude: extractValue('longitude'),
    distanceFromPune: extractValue('distanceFromPune'),
    imagesCount: extractArray('images'),
    amenitiesCount: extractArray('amenities'),
    nearestHighway: extractNestedValue('connectivity', 'nearestHighway'),
    nearestSchool: extractNestedValue('connectivity', 'nearestSchool'),
    nearestHospital: extractNestedValue('connectivity', 'nearestHospital'),
    nearestMarket: extractNestedValue('connectivity', 'nearestMarket'),
    description: extractValue('description').replace(/,/g, ';')
  });
});

// Create CSV content
let csv = csvHeader + '\n';
projects.forEach(p => {
  csv += [
    p.id,
    `"${p.name}"`,
    `"${p.developer}"`,
    `"${p.location}"`,
    `"${p.reraNumber}"`,
    p.reraVerified,
    `"${p.numberOfPlots}"`,
    `"${p.totalProjectSize}"`,
    `"${p.plotSizeStart}"`,
    `"${p.plotSizeEnd}"`,
    p.priceStart,
    p.priceEnd,
    p.pricePerSqFt,
    `"${p.inventoryAvailable}"`,
    `"${p.landOwnershipType}"`,
    p.fsi,
    p.latitude,
    p.longitude,
    p.distanceFromPune,
    p.imagesCount,
    p.amenitiesCount,
    `"${p.nearestHighway}"`,
    `"${p.nearestSchool}"`,
    `"${p.nearestHospital}"`,
    `"${p.nearestMarket}"`,
    `"${p.description}"`
  ].join(',') + '\n';
});

// Write CSV file
fs.writeFileSync('./projects_export.csv', csv);
console.log(`✅ CSV exported successfully!`);
console.log(`📊 Total projects: ${projects.length}`);
console.log(`📁 File location: ./projects_export.csv`);
