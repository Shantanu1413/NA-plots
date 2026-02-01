# Pune Plot Verified

A modern web application for browsing and managing RERA-verified NA plot projects in and around Pune. Built with React, TypeScript, Supabase, and deployed on Vercel.

## Features

- 🏘️ Browse RERA-verified plot projects with detailed information
- 🗺️ Interactive map view with project locations
- 🔍 Search and filter projects by location, price, FSI, and distance
- 📊 FSI calculator for plot buildable area estimation
- 🔐 Admin panel for adding and managing properties
- 📱 Fully responsive design for mobile and desktop
- ⚡ Fast and optimized with Vite

## Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TanStack React Query** - Data fetching and caching
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Component library
- **Lucide React** - Icons

### Backend
- **Supabase** - PostgreSQL database, authentication, and real-time features
- **Row Level Security** - Database security policies

### Deployment
- **Vercel** - Frontend hosting and CI/CD

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- Vercel account (for deployment)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd pune-plot-verified
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key  # Optional
   ```

4. **Set up Supabase database**
   - Create a new project at [supabase.com](https://supabase.com)
   - Run the migration: Copy contents of `supabase/migrations/20250101000000_create_properties_table.sql` and run in Supabase SQL Editor
   - (Optional) Seed data: Run `supabase/seed.sql` to populate with initial properties

5. **Start development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) in your browser.

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions including:
- Setting up Supabase backend
- Deploying to Vercel
- Configuring environment variables
- Setting up authentication
- Post-deployment tasks

## Project Structure

```
pune-plot-verified/
├── src/
│   ├── components/        # Reusable UI components
│   ├── contexts/          # React contexts (Auth, etc.)
│   ├── data/              # Mock data and types
│   ├── hooks/             # Custom React hooks
│   ├── integrations/      # Third-party integrations (Supabase)
│   ├── lib/               # Utility functions
│   ├── pages/             # Route pages
│   ├── services/          # API service layer
│   └── App.tsx            # Main app component
├── supabase/
│   ├── migrations/        # Database migrations
│   ├── config.toml        # Supabase configuration
│   └── seed.sql           # Initial data seed
├── public/                # Static assets
└── ...config files
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Features in Detail

### Public Pages
- **Home** (`/`) - Landing page with featured projects
- **Projects** (`/projects`) - All projects with search and filters
- **Project Detail** (`/project/:id`) - Detailed project information
- **Map View** (`/map`) - Interactive map with all project locations

### Admin Pages
- **Login** (`/login`) - Admin authentication
- **Admin Panel** (`/admin`) - Add and manage properties (requires authentication)

### Key Features
- Real-time data from Supabase
- Optimistic UI updates with React Query
- Row Level Security for database access control
- Responsive design with mobile-first approach
- SEO-friendly routing
- Image galleries with navigation
- FSI calculator tool
- RERA verification badges

## Environment Variables

### Required
- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anonymous key

### Optional
- `VITE_GOOGLE_MAPS_API_KEY` - For interactive map features

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and proprietary.

## Support

For issues and questions:
- Create an issue in the GitHub repository
- Contact the development team

---

Built with ❤️ using React, TypeScript, Supabase, and Vercel
