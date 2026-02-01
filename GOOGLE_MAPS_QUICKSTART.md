# 🗺️ Google Maps Quick Start

## ✅ Good News!

Your Google Maps feature is **already fully implemented** and ready to go! Just add an API key to activate it.

## 🚀 3-Step Activation

### 1. Get Your Free API Key (5 minutes)

1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project (or select existing)
3. Enable "Maps JavaScript API"
4. Create API key → Copy it

**Detailed Guide:** [Click here for step-by-step with screenshots](#detailed-setup)

### 2. Add to Your .env File

Open `.env` and add:

```bash
VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
```

### 3. Restart Server

```bash
# Stop server (Ctrl+C) then:
npm run dev
```

**Done!** Visit [http://localhost:5173/map](http://localhost:5173/map)

---

## 🎯 What You'll Get

### ✨ Features Already Implemented:

1. **Interactive Google Map**
   - Centered on Pune
   - Full-screen view
   - Zoom and pan controls

2. **Project Markers**
   - 🟢 Green pins = RERA Verified
   - 🔵 Blue pins = Other projects
   - Custom-designed pin icons

3. **Click to View Details**
   - Project name & developer
   - RERA verification badge
   - Location & price
   - "View Details" button

4. **Smart Integration**
   - Access from Navbar → "Map View"
   - From any project card → "View on Map"
   - Deep linking: `/map?project=ID`

### 📱 Bonus Features:

- Mobile responsive
- Loading states
- Error handling
- Setup instructions (if no API key)
- Pulls data from your Supabase database

---

## 💰 Pricing (Free for Most Sites!)

Google Maps offers:
- **$200 free credit** every month
- **~28,000 map loads** per month free
- Perfect for small to medium websites

**Most personal/business sites never pay anything!**

---

## 📍 Detailed Setup

### Step-by-Step Guide with Google Cloud Console

#### 1. Create Google Cloud Project

**Go to:** https://console.cloud.google.com/

- Click project dropdown (top left)
- Click "NEW PROJECT"
- Name: "RERA Plots Map" (or anything)
- Click "CREATE"

#### 2. Enable Maps JavaScript API

**In sidebar:**
- APIs & Services → Library
- Search: "Maps JavaScript API"
- Click on it
- Click "ENABLE"
- Wait ~30 seconds

#### 3. Create API Key

**In sidebar:**
- APIs & Services → Credentials
- Click "+ CREATE CREDENTIALS"
- Select "API key"
- **Copy the key immediately!**

#### 4. Secure Your API Key (Optional but Recommended)

Click "Edit API key" (pencil icon):

**Application restrictions:**
- Select "HTTP referrers"
- Add referrer:
  ```
  http://localhost:5173/*
  ```
- For production, add:
  ```
  https://yourdomain.com/*
  ```

**API restrictions:**
- Select "Restrict key"
- Check only: "Maps JavaScript API"
- Click "SAVE"

#### 5. Enable Billing (Required, but Free!)

**Don't worry** - Google requires billing info but:
- You get $200 FREE credit monthly
- Only charged if you exceed 28,000 loads/month
- Most sites never pay

**To enable:**
- Click "≡" menu → Billing
- "Link a billing account"
- Add payment method
- Activate free trial

---

## 🧪 Testing Your Map

### After Adding API Key:

1. **Restart your dev server** (very important!)
   ```bash
   # Stop with Ctrl+C, then:
   npm run dev
   ```

2. **Navigate to map:**
   ```
   http://localhost:5173/map
   ```

3. **You should see:**
   - Google Map of Pune area
   - Markers for all your properties
   - Green pins for RERA verified
   - Blue pins for others

4. **Test interactions:**
   - Click a marker → InfoWindow opens
   - Click "View Details" → Goes to project page
   - Zoom in/out
   - Pan around the map
   - Test on mobile (responsive)

---

## 🚨 Troubleshooting

### Blank Gray Screen

**Fix:**
- Check `.env` has API key
- Restart dev server
- Verify billing enabled in Google Cloud
- Check browser console for errors

### "For development purposes only" Watermark

**Fix:**
- Billing not enabled in Google Cloud
- Add payment method (you won't be charged)

### No Markers Appearing

**Fix:**
- Add properties in Admin panel
- Verify properties have lat/lng coordinates
- Pune area: lat ~18.5, lng ~73.8

### Map Works on Localhost but Not Production

**Fix:**
- Add production domain to API key restrictions
- Example: `https://yourdomain.com/*`

---

## 🎨 Customization (Optional)

### Change Pin Colors

Edit `src/pages/MapView.tsx`:

```typescript
// Line 117 - RERA verified color (currently green)
fill='%2322c55e'  // Change to any hex color

// Line 118 - Non-RERA color (currently blue)
fill='%233b82f6'  // Change to any hex color
```

### Adjust Map Zoom

```typescript
// Line 103 - Initial zoom level
zoom={10}  // 1-20 (higher = more zoomed in)
```

### Change Map Center

```typescript
// Lines 16-19 - Map center coordinates
const center = {
  lat: 18.5204,  // Your latitude
  lng: 73.8567,  // Your longitude
};
```

---

## 📚 Resources

- **Full Documentation:** [GOOGLE_MAPS_SETUP.md](./GOOGLE_MAPS_SETUP.md)
- **Google Cloud Console:** https://console.cloud.google.com/
- **Maps JavaScript API Docs:** https://developers.google.com/maps/documentation/javascript

---

## ✅ Checklist

- [ ] Created Google Cloud project
- [ ] Enabled Maps JavaScript API
- [ ] Created API key
- [ ] Added key to `.env` file
- [ ] Restarted dev server
- [ ] Tested map at `/map`
- [ ] Verified markers appear
- [ ] Tested InfoWindow popups
- [ ] Checked mobile responsiveness

---

## 🎉 You're Done!

Your interactive Google Maps with RERA-verified project markers is now live!

**Access it at:** http://localhost:5173/map

**Questions?** Check [GOOGLE_MAPS_SETUP.md](./GOOGLE_MAPS_SETUP.md) for detailed troubleshooting.
