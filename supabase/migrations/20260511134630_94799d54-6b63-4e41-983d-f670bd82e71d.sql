
-- Profiles
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "auth read profiles" ON public.profiles FOR SELECT TO authenticated USING (true);
CREATE POLICY "users update own profile" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid()=id);

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email), NEW.email);
  RETURN NEW;
END; $$;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Shared updated_at trigger
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

-- 1. Broodstock
CREATE TABLE public.broodstock (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL,
  source TEXT,
  origin TEXT,
  age_days INT,
  weight_g NUMERIC,
  health_status TEXT DEFAULT 'healthy',
  breeding_history TEXT,
  arrival_date DATE DEFAULT CURRENT_DATE,
  notes TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 2. Hatchery batches
CREATE TABLE public.hatchery_batches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_code TEXT NOT NULL,
  broodstock_id UUID REFERENCES public.broodstock(id) ON DELETE SET NULL,
  spawning_date DATE,
  tank_no TEXT,
  stage TEXT DEFAULT 'nauplii',
  initial_count INT,
  current_count INT,
  survival_rate NUMERIC,
  notes TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 3. Nursery
CREATE TABLE public.nursery_batches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_code TEXT NOT NULL,
  hatchery_batch_id UUID REFERENCES public.hatchery_batches(id) ON DELETE SET NULL,
  stocking_date DATE,
  pl_count INT,
  tank_no TEXT,
  avg_weight_g NUMERIC,
  mortality INT DEFAULT 0,
  notes TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 4. Ponds (grow-out)
CREATE TABLE public.ponds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pond_code TEXT NOT NULL UNIQUE,
  area_hectare NUMERIC,
  status TEXT DEFAULT 'idle',
  stocking_date DATE,
  stocked_count INT,
  expected_harvest DATE,
  notes TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Water quality logs
CREATE TABLE public.water_quality_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pond_id UUID REFERENCES public.ponds(id) ON DELETE CASCADE,
  log_date DATE DEFAULT CURRENT_DATE,
  ph NUMERIC, salinity NUMERIC, do_mg_l NUMERIC, temperature_c NUMERIC,
  ammonia NUMERIC, notes TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 5. Feed logs
CREATE TABLE public.feed_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pond_id UUID REFERENCES public.ponds(id) ON DELETE CASCADE,
  log_date DATE DEFAULT CURRENT_DATE,
  feed_type TEXT,
  quantity_kg NUMERIC,
  cost NUMERIC,
  medicines TEXT,
  notes TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 6. Harvest
CREATE TABLE public.harvests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pond_id UUID REFERENCES public.ponds(id) ON DELETE SET NULL,
  harvest_date DATE DEFAULT CURRENT_DATE,
  total_weight_kg NUMERIC,
  count_per_kg INT,
  size_grade TEXT,
  biomass_kg NUMERIC,
  notes TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 7. Processing batches
CREATE TABLE public.processing_batches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lot_no TEXT NOT NULL,
  harvest_id UUID REFERENCES public.harvests(id) ON DELETE SET NULL,
  process_date DATE DEFAULT CURRENT_DATE,
  pack_type TEXT,
  grade_size TEXT,
  output_kg NUMERIC,
  export_docs TEXT,
  notes TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 8. Sales
CREATE TABLE public.sales (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_no TEXT NOT NULL,
  buyer_name TEXT NOT NULL,
  buyer_country TEXT,
  processing_batch_id UUID REFERENCES public.processing_batches(id) ON DELETE SET NULL,
  sale_date DATE DEFAULT CURRENT_DATE,
  quantity_kg NUMERIC,
  unit_price NUMERIC,
  total_amount NUMERIC,
  shipment_status TEXT DEFAULT 'pending',
  tracking_no TEXT,
  notes TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 9. Financial entries
CREATE TABLE public.financial_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entry_date DATE DEFAULT CURRENT_DATE,
  entry_type TEXT NOT NULL, -- income | expense
  category TEXT,
  pond_id UUID REFERENCES public.ponds(id) ON DELETE SET NULL,
  amount NUMERIC NOT NULL,
  description TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Apply updated_at triggers
DO $$
DECLARE t TEXT;
BEGIN
  FOR t IN SELECT unnest(ARRAY['broodstock','hatchery_batches','nursery_batches','ponds','harvests','processing_batches','sales']) LOOP
    EXECUTE format('CREATE TRIGGER set_updated_at_%I BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();', t, t);
  END LOOP;
END $$;

-- Enable RLS and shared-access policies
DO $$
DECLARE t TEXT;
BEGIN
  FOR t IN SELECT unnest(ARRAY['broodstock','hatchery_batches','nursery_batches','ponds','water_quality_logs','feed_logs','harvests','processing_batches','sales','financial_entries']) LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('CREATE POLICY "auth read %I" ON public.%I FOR SELECT TO authenticated USING (true);', t, t);
    EXECUTE format('CREATE POLICY "auth insert %I" ON public.%I FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);', t, t);
    EXECUTE format('CREATE POLICY "auth update %I" ON public.%I FOR UPDATE TO authenticated USING (true);', t, t);
    EXECUTE format('CREATE POLICY "auth delete %I" ON public.%I FOR DELETE TO authenticated USING (true);', t, t);
  END LOOP;
END $$;
