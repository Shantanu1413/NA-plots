# Google Maps Integration Setup Guide

Your Google Maps feature is already implemented! Follow these steps to activate it.

## 📍 What's Already Done

✅ Google Maps React component fully implemented
✅ Project markers with custom icons (green for RERA verified, blue for others)
✅ InfoWindow popups showing project details
✅ Click on markers to see project information
✅ Navigation links already in place (Home, Navbar)
✅ Responsive map design

## 🚀 Quick Activation (3 Steps)

### Step 1: Get Your Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Maps JavaScript API**:
   - Click "Enable APIs and Services"
   - Search for "Maps JavaScript API"
   - Click "Enable"
4. Create API Key:
   - Go to "Credentials"
   - Click "Create Credentials" → "API Key"
   - Copy your API key

### Step 2: Add API Key to Your Project

Add the API key to your `.env` file:

```bash
VITE_GOOGLE_MAPS_API_KEY=YOUR_API_KEY_HERE
```

Replace `YOUR_API_KEY_HERE` with your actual API key.

### Step 3: Restart Your Development Server

```bash
# Stop the current server (Ctrl+C)
# Then restart
npm run dev
```

That's it! Navigate to http://localhost:5173/map to see your map with all projects!

## 🗺️ Features Included

### Map Display
- Interactive Google Map centered on Pune
- Full-screen map view
- Zoom and pan controls
- Satellite/Terrain view toggle

### Project Markers
- 🟢 **Green pins** = RERA Verified projects
- 🔵 **Blue pins** = Regular projects
- Custom pin icons that match your brand
- Click any pin to see project details

### Info Windows
When you click a marker, you'll see:
- Project name
- Developer name
- RERA verification badge (if verified)
- Location
- Price range
- "View Details" button → navigates to full project page

### Navigation
- Access from Navbar: Click "Map View"
- Access from Home page: "View Map" button
- Access from Project cards: "View on Map" button
- Deep linking: `/map?project=PROJECT_ID` centers on specific project

## 🔧 Detailed API Setup Instructions

### Creating a Google Cloud Project

1. **Sign in to Google Cloud Console**
   - Visit: https://console.cloud.google.com/
   - Sign in with your Google account

2. **Create a New Project**
   - Click the project dropdown at the top
   - Click "New Project"
   - Enter project name: "RERA Plots Pune" (or any name)
   - Click "Create"

3. **Enable Maps JavaScript API**
   - In the sidebar, go to "APIs & Services" → "Library"
   - Search for "Maps JavaScript API"
   - Click on it
   - Click "Enable" button
   - Wait for activation (takes a few seconds)

4. **Create API Credentials**
   - Go to "APIs & Services" → "Credentials"
   - Click "+ CREATE CREDENTIALS" button
   - Select "API key"
   - Your API key will be generated

5. **Restrict Your API Key (Recommended)**
   For security, restrict your API key:

   **Application restrictions:**
   - Click "Edit API key" (pencil icon)
   - Under "Application restrictions", select "HTTP referrers"
   - Add these referrers:
     ```
     http://localhost:5173/*
     http://localhost:*
     https://yourdomain.com/*
     ```

   **API restrictions:**
   - Select "Restrict key"
   - Check only "Maps JavaScript API"
   - Click "Save"

### Billing Setup (Required by Google)

Google Maps requires billing to be enabled, but offers:
- **$200 free credit per month**
- **28,000 free map loads per month**
- Most small to medium sites stay within the free tier

To enable billing:
1. Go to "Billing" in Google Cloud Console
2. Click "Link a billing account"
3. Add payment method (credit card)
4. Don't worry - you won't be charged until you exceed the free tier

### Monitoring Usage

Check your Maps API usage:
1. Go to "APIs & Services" → "Dashboard"
2. Click on "Maps JavaScript API"
3. View usage statistics and quotas

## 📝 Environment Variables

Your `.env` file should have:

```bash
# Supabase (already configured)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key

# Google Maps API Key
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

# RERA Verification API
VITE_RERA_API_URL=http://localhost:5000
```

## 🎨 Customization Options

The map is already configured, but you can customize it further in `src/pages/MapView.tsx`:

### Change Map Center
```typescript
const center = {
  lat: 18.5204,  // Pune latitude
  lng: 73.8567,  // Pune longitude
};
```

### Change Initial Zoom Level
```typescript
<GoogleMap
  zoom={10}  // Change this (1-20, higher = more zoomed in)
  // ...
/>
```

### Customize Pin Colors
```typescript
// For RERA verified (currently green)
url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 24 24' fill='%2322c55e'%3E..."

// For non-RERA (currently blue)
url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 24 24' fill='%233b82f6'%3E..."
```

Change `%2322c55e` (green) or `%233b82f6` (blue) to other hex colors.

### Enable More Map Controls
```typescript
<GoogleMap
  options={{
    mapTypeControl: true,      // Show Satellite/Terrain toggle
    fullscreenControl: true,    // Already enabled
    streetViewControl: true,    // Enable Street View
    zoomControl: true,          // Show +/- zoom buttons
  }}
/>
```

## 🧪 Testing Your Map

### Test Checklist

After setup, verify:
- [ ] Map loads on `/map` route
- [ ] Multiple project markers appear
- [ ] Green pins for RERA verified projects
- [ ] Blue pins for non-verified projects
- [ ] Click marker → InfoWindow opens
- [ ] InfoWindow shows project details
- [ ] "View Details" button works
- [ ] Map is responsive on mobile
- [ ] Zoom controls work
- [ ] Pan (drag) works

### Test with Sample Data

Your map will automatically show all properties from your Supabase database. Make sure you have:
- At least a few projects in the database
- Each project has valid `latitude` and `longitude` values
- Projects should be in the Pune area (lat: ~18.5, lng: ~73.8)

## 🚨 Troubleshooting

### Map Shows Blank Gray Screen

**Possible Causes:**
1. Invalid or missing API key
2. Maps JavaScript API not enabled
3. Billing not set up on Google Cloud
4. API key restrictions too strict

**Solutions:**
- Check `.env` file has `VITE_GOOGLE_MAPS_API_KEY`
- Verify API key is correct (no extra spaces)
- Restart development server after adding API key
- Check browser console for error messages
- Verify billing is enabled in Google Cloud Console

### "This page can't load Google Maps correctly"

**Error Message:**
> "For development purposes only" watermark appears

**Solution:**
- This means billing isn't enabled
- Go to Google Cloud Console → Billing
- Add a payment method (you won't be charged within free tier)

### Markers Don't Appear

**Possible Causes:**
1. No projects in database
2. Invalid latitude/longitude values
3. Projects outside map view

**Solutions:**
- Add test projects in Admin panel
- Verify lat/lng values are correct (Pune: ~18.5, ~73.8)
- Zoom out to see if markers appear

### InfoWindow Not Opening

**Possible Cause:**
- JavaScript error in click handler

**Solution:**
- Check browser console for errors
- Verify project data has all required fields

### API Key Errors

**Error:** "API key not valid"

**Solutions:**
1. Double-check API key is copied correctly
2. Remove any spaces or newlines
3. Regenerate API key if needed
4. Check API restrictions aren't blocking localhost

**Error:** "RefererNotAllowedMapError"

**Solutions:**
1. Edit API key restrictions in Google Cloud Console
2. Add `http://localhost:5173/*` to allowed referrers
3. Or temporarily remove all restrictions for testing

## 📊 Cost Estimation

### Free Tier (Included Every Month)
- **$200 in free Google Maps credit**
- **~28,000 map loads** (enough for most small-medium sites)

### Beyond Free Tier
- Dynamic Maps: $7 per 1,000 loads
- Static Maps: $2 per 1,000 loads

**Typical Usage:**
- Personal/Small Site: Stay within free tier ✅
- Medium Site (1000 visitors/day): Still mostly free ✅
- Large Site (10000+ visitors/day): Monitor usage 📊

## 🎯 Next Steps

After setup:

1. **Test the Map**
   - Visit http://localhost:5173/map
   - Click on markers
   - Test on mobile devices

2. **Add More Projects**
   - Go to Admin panel
   - Add projects with correct coordinates
   - Use RERA verification for green markers

3. **Customize Styling**
   - Adjust colors, zoom levels
   - Add custom map styles
   - Enhance InfoWindow design

4. **Production Deployment**
   - Add production domain to API key restrictions
   - Set up monitoring for API usage
   - Consider caching strategies

## 📚 Resources

- [Google Maps JavaScript API Documentation](https://developers.google.com/maps/documentation/javascript)
- [React Google Maps API Library](https://react-google-maps-api-docs.netlify.app/)
- [Google Cloud Console](https://console.cloud.google.com/)
- [Maps Pricing Calculator](https://mapsplatformtransition.withgoogle.com/calculator)

## ✅ Summary

Your map is fully built and ready! Just:
1. Get a Google Maps API key
2. Add it to `.env`
3. Restart your server
4. Visit `/map`

The map will show all your RERA-verified plots with beautiful markers and interactive popups! 🗺️✨
