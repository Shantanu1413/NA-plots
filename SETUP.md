# Quick Setup Guide

This is a condensed setup guide to get your application running quickly. For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md).

## 🚀 Quick Start (5 minutes)

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Set Up Supabase

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to **SQL Editor** and run this migration:

```sql
-- Copy and paste the entire contents of:
-- supabase/migrations/20250101000000_create_properties_table.sql
```

4. (Optional) Seed initial data by running:

```sql
-- Copy and paste the entire contents of:
-- supabase/seed.sql
```

5. Get your credentials from **Project Settings** → **API**:
   - Project URL
   - anon public key

### Step 3: Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### Step 4: Run Development Server

```bash
npm run dev
```

Visit http://localhost:5173 🎉

## 🔐 Setting Up Admin Access

### Create Admin User in Supabase

1. Go to **Authentication** → **Users** in Supabase dashboard
2. Click **"Add user"** → **"Create new user"**
3. Enter email and password
4. Click **"Create user"**

### Access Admin Panel

1. Visit http://localhost:5173/login
2. Sign in with your admin credentials
3. Go to http://localhost:5173/admin to add properties

## 📦 What's Included?

- ✅ Database schema with Row Level Security
- ✅ Seed data (10 sample properties)
- ✅ Public pages (Home, Projects, Detail, Map)
- ✅ Admin panel for managing properties
- ✅ Authentication system
- ✅ API service layer
- ✅ Responsive UI components

## 🌐 Deploy to Production

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete deployment instructions.

**Quick Summary:**
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel
4. Deploy!

## 📝 Next Steps

- [ ] Add your Supabase credentials to `.env`
- [ ] Run database migrations
- [ ] Create an admin user
- [ ] Test locally
- [ ] Deploy to Vercel
- [ ] Configure custom domain (optional)

## 🆘 Need Help?

- Check [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions
- Check [README.md](./README.md) for project overview
- Review Supabase docs: [docs.supabase.com](https://docs.supabase.com)
- Review Vercel docs: [vercel.com/docs](https://vercel.com/docs)

## 🔧 Common Issues

**"Missing Supabase environment variables"**
- Make sure `.env` file exists and has correct values
- Restart the dev server after adding environment variables

**"Properties not loading"**
- Check if database migration ran successfully
- Verify seed data was inserted
- Check browser console for errors

**"Can't access admin panel"**
- Make sure you created an admin user in Supabase
- Verify you're using the correct credentials
- Check Supabase Authentication logs

---

That's it! You're ready to start building 🚀
