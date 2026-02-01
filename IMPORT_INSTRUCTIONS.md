# 🚀 Supabase Database Import Instructions

This guide will help you import all 27 NA Plot projects into your Supabase database.

## 📋 Prerequisites

1. ✅ Supabase project created
2. ✅ `.env` file configured with Supabase credentials:
   ```
   VITE_SUPABASE_URL=your-project-url
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

## 🎯 Import Steps

### Step 1: Run the Import Script

```bash
node import-to-supabase.cjs
```

This will:
- ✅ Connect to your Supabase database
- ✅ Clear existing data (optional - commented out by default)
- ✅ Import all 27 projects (including Mulshi/Kasarsai/Panshet)
- ✅ Show progress for each project
- ✅ Display success/error summary

### Step 2: Verify Import

After running the script, you should see:
```
==========================================================
📊 IMPORT SUMMARY
==========================================================
✅ Successfully imported: 27 projects
❌ Failed to import: 0 projects
📈 Total projects in database: 27
==========================================================
```

### Step 3: Check Supabase Dashboard

1. Go to https://app.supabase.com
2. Open your project
3. Navigate to **Table Editor** → **properties**
4. You should see all 27 projects listed

## 📊 What Gets Imported

### RERA-Verified Projects (24)
- ✅ All original projects (Casa County, Godrej Eden, etc.)
- ✅ New Pune/Navi Mumbai projects
- ✅ Green Meadows Pachane (Kasarsai)
- ✅ Satvam Hills (Mulshi)
- ✅ Nature Nest Mulshi

### Non-RERA Projects (3)
- ⚠️ Wild Flower (Mulshi)
- ⚠️ Paloma (Kasarsai)
- ⚠️ Vastushilpa (Kasarsai)

## 🎨 Frontend Changes

After import, your application will:
- ✅ Fetch projects from Supabase database
- ✅ Display loading states while fetching
- ✅ Show all projects with correct RERA badges
- ✅ Support real-time updates via admin panel

## 🔧 Troubleshooting

### Error: Missing Supabase credentials
**Solution**: Check your `.env` file has correct values:
```bash
cat .env | grep VITE_SUPABASE
```

### Error: Connection refused
**Solution**: Verify your Supabase project is active and the URL is correct

### Error: Permission denied
**Solution**: Check Supabase RLS policies allow inserts from your anon key

### No projects showing on website
**Solution**:
1. Check browser console for errors
2. Verify import script completed successfully
3. Check Supabase dashboard that projects exist

## 📈 CSV Export (Already Done)

Your projects are also exported to:
- ✅ `projects_export.csv` - All 27 projects in spreadsheet format

Use this for:
- Backup
- Analysis in Excel
- Sharing with stakeholders

## 🎯 Next Steps

After successful import:

1. **View Projects**: Visit http://localhost:8081/projects
2. **Admin Panel**: Visit http://localhost:8081/admin to add/edit
3. **Add Admin Role**: Use Supabase dashboard to grant admin access

### Grant Admin Access

```sql
-- In Supabase SQL Editor
INSERT INTO user_roles (user_id, role)
VALUES ('your-user-id-from-auth', 'admin');
```

Get your user ID from:
- Supabase Dashboard → Authentication → Users → Copy UUID

## 🚨 Important Notes

- **Backup**: CSV file `projects_export.csv` contains all data
- **Mock Data**: Original `mockProjects.ts` preserved as backup
- **RLS**: Ensure Row Level Security policies are configured
- **RERA Status**: Non-RERA projects marked with `rera_verified: false`

## ✅ Verification Checklist

- [ ] Import script runs without errors
- [ ] 27 projects visible in Supabase dashboard
- [ ] Website shows all projects at /projects
- [ ] RERA badges display correctly
- [ ] Admin panel accessible at /admin
- [ ] Can create new projects via admin panel

## 🆘 Need Help?

If you encounter issues:
1. Check the terminal output for specific error messages
2. Verify `.env` file configuration
3. Check Supabase dashboard for RLS policy issues
4. Review browser console for frontend errors

---

**Status**: ✅ All files ready for import
**Projects**: 27 (24 RERA + 3 Non-RERA)
**Script**: import-to-supabase.cjs
**CSV**: projects_export.csv
