-- Create enum for project status
CREATE TYPE public.project_status AS ENUM ('draft', 'pending_verification', 'verified', 'live', 'suspended', 'removed');

-- Create enum for plot type
CREATE TYPE public.plot_type AS ENUM ('na_plot', 'na_land');

-- Create projects table
CREATE TABLE public.projects (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  developer TEXT NOT NULL,
  location TEXT NOT NULL,
  rera_number TEXT,
  rera_verified BOOLEAN NOT NULL DEFAULT false,
  rera_verification_timestamp TIMESTAMPTZ,
  rera_verification_details JSONB,
  plot_type public.plot_type NOT NULL DEFAULT 'na_plot',
  plot_sizes JSONB NOT NULL DEFAULT '[]'::jsonb,
  price_per_sqft DECIMAL(10,2),
  starting_price DECIMAL(15,2),
  fsi DECIMAL(4,2),
  latitude DECIMAL(10,7),
  longitude DECIMAL(10,7),
  distance_from_pune DECIMAL(6,2),
  images JSONB NOT NULL DEFAULT '[]'::jsonb,
  amenities JSONB NOT NULL DEFAULT '[]'::jsonb,
  connectivity JSONB,
  description TEXT,
  developer_overview TEXT,
  tagline TEXT,
  unique_selling_points TEXT[],
  status public.project_status NOT NULL DEFAULT 'draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_by UUID REFERENCES auth.users(id),
  updated_by UUID REFERENCES auth.users(id)
);

-- Create RERA verification logs table
CREATE TABLE public.rera_verification_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  rera_number TEXT NOT NULL,
  verification_status TEXT NOT NULL,
  verification_response JSONB,
  verified_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  verified_by UUID REFERENCES auth.users(id)
);

-- Create project import logs table
CREATE TABLE public.project_import_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  import_source TEXT NOT NULL,
  projects_count INTEGER NOT NULL DEFAULT 0,
  successful_imports INTEGER NOT NULL DEFAULT 0,
  failed_imports INTEGER NOT NULL DEFAULT 0,
  import_data JSONB,
  error_details JSONB,
  imported_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  imported_by UUID REFERENCES auth.users(id)
);

-- Create user roles enum
CREATE TYPE public.app_role AS ENUM ('admin', 'editor', 'viewer');

-- Create user roles table
CREATE TABLE public.user_roles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, role)
);

-- Create security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Enable RLS on all tables
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rera_verification_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_import_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- RLS Policies for projects
-- Anyone can view live projects
CREATE POLICY "Anyone can view live projects" ON public.projects
  FOR SELECT USING (status = 'live' OR auth.uid() IS NOT NULL);

-- Admins can do everything
CREATE POLICY "Admins can manage all projects" ON public.projects
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Editors can create and update
CREATE POLICY "Editors can create projects" ON public.projects
  FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'editor') OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Editors can update projects" ON public.projects
  FOR UPDATE USING (public.has_role(auth.uid(), 'editor') OR public.has_role(auth.uid(), 'admin'));

-- RLS Policies for verification logs
CREATE POLICY "Admins can view verification logs" ON public.rera_verification_logs
  FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins and editors can create logs" ON public.rera_verification_logs
  FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));

-- RLS Policies for import logs
CREATE POLICY "Admins can view import logs" ON public.project_import_logs
  FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can create import logs" ON public.project_import_logs
  FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for user roles
CREATE POLICY "Users can view their own roles" ON public.user_roles
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Admins can manage all roles" ON public.user_roles
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for projects table
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_projects_status ON public.projects(status);
CREATE INDEX idx_projects_developer ON public.projects(developer);
CREATE INDEX idx_projects_location ON public.projects(location);
CREATE INDEX idx_projects_rera_verified ON public.projects(rera_verified);
CREATE INDEX idx_projects_created_at ON public.projects(created_at DESC);
CREATE INDEX idx_rera_logs_project ON public.rera_verification_logs(project_id);
CREATE INDEX idx_import_logs_imported_at ON public.project_import_logs(imported_at DESC);