# Deployment Guide

This guide will walk you through deploying your Pune Plot Verified application with Supabase backend and Vercel frontend.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [Git](https://git-scm.com/)
- [Supabase Account](https://supabase.com/)
- [Vercel Account](https://vercel.com/)
- [GitHub Account](https://github.com/)

---

## Part 1: Set Up Supabase Backend

### Step 1: Create a Supabase Project

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Click **"New Project"**
3. Fill in the details:
   - **Name**: `pune-plot-verified` (or your preferred name)
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose the closest region to your users
4. Click **"Create new project"** and wait for it to finish setting up (1-2 minutes)

### Step 2: Run Database Migrations

1. In your Supabase project dashboard, go to **SQL Editor** (left sidebar)
2. Click **"New Query"**
3. Copy the contents of `supabase/migrations/20250101000000_create_properties_table.sql` from your project
4. Paste it into the SQL editor
5. Click **"Run"** to create the properties table and set up Row Level Security policies

### Step 3: Seed Initial Data (Optional)

1. Still in the SQL Editor, create a new query
2. Copy the contents of `supabase/seed.sql` from your project
3. Paste and run it to populate your database with the initial 10 properties
4. Verify the data by going to **Table Editor** → **properties**

### Step 4: Get Your Supabase Credentials

1. Go to **Project Settings** (gear icon in left sidebar)
2. Click **API** in the left menu
3. Copy these values (you'll need them later):
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (the long JWT token under "Project API keys")

### Step 5: Enable Email Authentication

1. Go to **Authentication** → **Providers** in your Supabase dashboard
2. Make sure **Email** is enabled
3. Configure email templates if desired
4. For production, set up a custom SMTP provider (optional but recommended)

### Step 6: Create an Admin User

1. Go to **Authentication** → **Users**
2. Click **"Add user"** → **"Create new user"**
3. Enter an email and password for your admin account
4. Click **"Create user"**
5. This user can now log in at `/login` to access the `/admin` panel

---

## Part 2: Deploy Frontend to Vercel

### Step 1: Push Code to GitHub

1. Initialize git if not already done:
   ```bash
   git init
   git add .
   git commit -m "Initial commit with Supabase integration"
   ```

2. Create a new repository on GitHub:
   - Go to [github.com/new](https://github.com/new)
   - Name it `pune-plot-verified`
   - **Do NOT** initialize with README (your code already has one)
   - Click **"Create repository"**

3. Push your code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/pune-plot-verified.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Connect Vercel to GitHub

1. Go to [vercel.com](https://vercel.com)
2. Click **"Add New..."** → **"Project"**
3. Click **"Import Git Repository"**
4. Select your `pune-plot-verified` repository
5. If you don't see it, click **"Adjust GitHub App Permissions"** and grant access

### Step 3: Configure Environment Variables

In the Vercel project configuration:

1. Expand **"Environment Variables"**
2. Add these variables:

   | Name | Value | Where to find it |
   |------|-------|------------------|
   | `VITE_SUPABASE_URL` | Your Supabase project URL | Supabase → Settings → API → Project URL |
   | `VITE_SUPABASE_ANON_KEY` | Your Supabase anon key | Supabase → Settings → API → anon public key |
   | `VITE_GOOGLE_MAPS_API_KEY` | Your Google Maps API key (optional) | [Google Cloud Console](https://console.cloud.google.com/) |

3. Make sure all variables are set for **Production**, **Preview**, and **Development** environments

### Step 4: Deploy

1. Click **"Deploy"**
2. Wait 1-2 minutes for the build to complete
3. Once done, you'll get a URL like `https://pune-plot-verified.vercel.app`

### Step 5: Configure Custom Domain (Optional)

1. In your Vercel project, go to **Settings** → **Domains**
2. Add your custom domain (e.g., `puneplots.com`)
3. Follow Vercel's instructions to configure your DNS records
4. Wait for DNS propagation (can take up to 48 hours)

---

## Part 3: Local Development Setup

### Step 1: Clone and Install

```bash
git clone https://github.com/YOUR_USERNAME/pune-plot-verified.git
cd pune-plot-verified
npm install
```

### Step 2: Configure Environment Variables

1. Copy the example env file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   VITE_GOOGLE_MAPS_API_KEY=your-google-maps-key (optional)
   ```

### Step 3: Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to see your app running locally.

---

## Part 4: Post-Deployment Tasks

### Update Site URL in Supabase

1. Go to Supabase **Authentication** → **URL Configuration**
2. Add your Vercel deployment URL to **Site URL**: `https://your-app.vercel.app`
3. Add to **Redirect URLs**:
   - `https://your-app.vercel.app/**`
   - `http://localhost:5173/**` (for local development)

### Test the Application

1. **Public Pages**: Visit your deployed URL and test:
   - Home page (`/`)
   - Projects listing (`/projects`)
   - Individual project details (`/project/:id`)
   - Map view (`/map`)

2. **Admin Access**:
   - Go to `/login`
   - Sign in with the admin credentials you created in Supabase
   - Access `/admin` to add new properties

### Monitor and Maintain

- **Supabase Dashboard**: Monitor database usage, API calls, and errors
- **Vercel Dashboard**: Check deployment logs, analytics, and performance
- **Enable Vercel Analytics** (optional): Vercel → Project → Analytics → Enable

---

## Environment Variables Reference

### Required Variables

- `VITE_SUPABASE_URL`: Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Your Supabase anon/public key

### Optional Variables

- `VITE_GOOGLE_MAPS_API_KEY`: For interactive map features

---

## Troubleshooting

### "Missing Supabase environment variables" Error

- Make sure you've set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel
- Redeploy after adding environment variables

### Properties Not Loading

- Check Supabase logs: Dashboard → Logs
- Verify the `properties` table exists and has data
- Check browser console for errors

### Authentication Not Working

- Verify Site URL is set correctly in Supabase Authentication settings
- Make sure email provider is enabled in Supabase
- Check that admin user exists in Supabase Authentication → Users

### Build Fails on Vercel

- Check the build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Try running `npm run build` locally to reproduce the error

### Map Not Showing

- Add your Google Maps API key to environment variables
- Make sure the API key has the correct restrictions and APIs enabled
- Enable Maps JavaScript API in Google Cloud Console

---

## Updating Your Application

### Deploy New Changes

1. Make changes locally
2. Test locally: `npm run dev`
3. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Description of changes"
   git push origin main
   ```
4. Vercel will automatically detect the push and deploy

### Update Database Schema

1. Create a new migration file in `supabase/migrations/`
2. Run the migration in Supabase SQL Editor
3. For major changes, test in a staging environment first

---

## Support

- **Supabase**: [docs.supabase.com](https://docs.supabase.com)
- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **React + Vite**: [vitejs.dev](https://vitejs.dev)

---

## Next Steps

- [ ] Set up custom domain
- [ ] Configure email templates in Supabase
- [ ] Add Google Maps API key for interactive maps
- [ ] Set up analytics tracking
- [ ] Configure SEO metadata
- [ ] Add sitemap generation
- [ ] Set up automated backups for Supabase

Congratulations! Your application is now live! 🎉
