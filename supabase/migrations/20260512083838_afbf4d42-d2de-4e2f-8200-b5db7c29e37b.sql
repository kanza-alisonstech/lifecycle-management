
-- Helper function reused
-- (set_updated_at already exists)

CREATE TABLE public.inventory_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_code text NOT NULL,
  name text NOT NULL,
  category text,
  unit text DEFAULT 'kg',
  current_stock numeric DEFAULT 0,
  reorder_level numeric DEFAULT 0,
  unit_cost numeric,
  expiry_date date,
  location text,
  notes text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.suppliers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text,
  contact_person text,
  phone text,
  email text,
  address text,
  rating numeric,
  notes text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.purchase_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  po_number text NOT NULL,
  supplier_name text,
  order_date date DEFAULT CURRENT_DATE,
  item text,
  quantity numeric,
  unit_price numeric,
  total_amount numeric,
  status text DEFAULT 'pending',
  expected_delivery date,
  notes text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.employees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  emp_code text NOT NULL,
  full_name text NOT NULL,
  role text,
  department text,
  phone text,
  email text,
  joining_date date,
  monthly_salary numeric,
  status text DEFAULT 'active',
  notes text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.attendance_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_name text,
  log_date date DEFAULT CURRENT_DATE,
  status text DEFAULT 'present',
  hours_worked numeric,
  overtime_hours numeric DEFAULT 0,
  notes text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.equipment (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  asset_code text NOT NULL,
  name text NOT NULL,
  type text,
  location text,
  purchase_date date,
  cost numeric,
  status text DEFAULT 'operational',
  last_maintenance date,
  next_maintenance date,
  notes text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.lab_tests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  test_code text NOT NULL,
  test_date date DEFAULT CURRENT_DATE,
  sample_source text,
  test_type text,
  result text,
  pathogen text,
  performed_by text,
  notes text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.mortality_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pond_id uuid,
  log_date date DEFAULT CURRENT_DATE,
  dead_count integer DEFAULT 0,
  suspected_cause text,
  action_taken text,
  notes text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.growth_samples (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pond_id uuid,
  sample_date date DEFAULT CURRENT_DATE,
  sample_size integer,
  avg_weight_g numeric,
  avg_length_cm numeric,
  estimated_biomass_kg numeric,
  notes text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.certifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cert_name text NOT NULL,
  cert_type text,
  issuing_body text,
  cert_number text,
  issue_date date,
  expiry_date date,
  status text DEFAULT 'active',
  notes text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_code text NOT NULL,
  name text NOT NULL,
  country text,
  contact_person text,
  phone text,
  email text,
  credit_limit numeric,
  payment_terms text,
  notes text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.shipments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_no text NOT NULL,
  invoice_no text,
  carrier text,
  container_no text,
  origin text,
  destination text,
  dispatch_date date,
  eta date,
  temperature_c numeric,
  status text DEFAULT 'in-transit',
  notes text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS + uniform policies for all 12 tables
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'inventory_items','suppliers','purchase_orders','employees','attendance_logs',
    'equipment','lab_tests','mortality_logs','growth_samples','certifications','customers','shipments'
  ]
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('CREATE POLICY "auth read %1$s" ON public.%1$I FOR SELECT TO authenticated USING (true);', t);
    EXECUTE format('CREATE POLICY "auth insert %1$s" ON public.%1$I FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);', t);
    EXECUTE format('CREATE POLICY "auth update %1$s" ON public.%1$I FOR UPDATE TO authenticated USING (true);', t);
    EXECUTE format('CREATE POLICY "auth delete %1$s" ON public.%1$I FOR DELETE TO authenticated USING (true);', t);
  END LOOP;

  -- updated_at triggers for tables that have it
  FOREACH t IN ARRAY ARRAY[
    'inventory_items','suppliers','purchase_orders','employees',
    'equipment','certifications','customers','shipments'
  ]
  LOOP
    EXECUTE format('CREATE TRIGGER set_updated_at_%1$s BEFORE UPDATE ON public.%1$I FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();', t);
  END LOOP;
END $$;
