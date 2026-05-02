-- User roles enum and table
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- RLS on user_roles
CREATE POLICY "Users can view own roles"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Installations table
CREATE TABLE public.installations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  volume text NOT NULL DEFAULT '',
  model text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'Residencial',
  featured boolean NOT NULL DEFAULT false,
  before_image_url text,
  after_image_url text,
  display_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.installations ENABLE ROW LEVEL SECURITY;

-- Public read access for installations
CREATE POLICY "Anyone can view installations"
  ON public.installations FOR SELECT
  TO anon, authenticated
  USING (true);

-- Admin CRUD on installations
CREATE POLICY "Admins can insert installations"
  ON public.installations FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update installations"
  ON public.installations FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete installations"
  ON public.installations FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Storage bucket for installation images
INSERT INTO storage.buckets (id, name, public)
VALUES ('installations', 'installations', true);

-- Storage policies
CREATE POLICY "Anyone can view installation images"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'installations');

CREATE POLICY "Admins can upload installation images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'installations' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update installation images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'installations' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete installation images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'installations' AND public.has_role(auth.uid(), 'admin'));