-- CREATE EXTENSIONS IF NOT EXISTS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. CUSTOMERS TABLE
CREATE TABLE IF NOT EXISTS public.customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL UNIQUE,
    alternate_phone TEXT,
    email TEXT,
    address TEXT,
    city TEXT,
    pincode TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE SEQUENCE IF NOT EXISTS public.ticket_number_seq START WITH 1;

-- 2. SERVICE REQUESTS TABLE
CREATE TABLE IF NOT EXISTS public.service_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ticket_id TEXT NOT NULL UNIQUE DEFAULT CONCAT('TV-2026-', LPAD(nextval('public.ticket_number_seq')::TEXT, 5, '0')),
    customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
    tv_brand TEXT NOT NULL,
    tv_model TEXT,
    tv_type TEXT,
    tv_size TEXT,
    issue_category TEXT,
    issue_description TEXT NOT NULL,
    urgency TEXT,
    status TEXT DEFAULT 'New Request' NOT NULL,
    visit_date DATE,
    visit_time TEXT,
    status_notes TEXT,
    diagnosis_notes TEXT,
    parts_required TEXT,
    estimated_cost NUMERIC(10,2),
    final_cost NUMERIC(10,2),
    warranty_days INTEGER DEFAULT 30,
    internal_notes TEXT,
    priority_score INTEGER DEFAULT 0,
    source TEXT DEFAULT 'website',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. UPLOADED IMAGES TABLE
CREATE TABLE IF NOT EXISTS public.uploaded_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID REFERENCES public.service_requests(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. STATUS UPDATES TABLE
CREATE TABLE IF NOT EXISTS public.status_updates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID REFERENCES public.service_requests(id) ON DELETE CASCADE,
    status TEXT NOT NULL,
    note TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. ADMIN USERS TABLE
CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL DEFAULT 'admin',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. INVENTORY TABLE
CREATE TABLE IF NOT EXISTS public.inventory (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    part_name TEXT NOT NULL,
    part_number TEXT NOT NULL UNIQUE,
    brand TEXT NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 0,
    min_quantity INTEGER NOT NULL DEFAULT 5,
    cost NUMERIC(10,2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- AUTO-UPDATE UPDATED_AT FUNCTION
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- CREATE TRIGGERS
CREATE TRIGGER update_customers_updated_at BEFORE UPDATE ON public.customers FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_service_requests_updated_at BEFORE UPDATE ON public.service_requests FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_inventory_updated_at BEFORE UPDATE ON public.inventory FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- SEED PRIMARY ADMIN IN AUTH.USERS (If it doesn't already exist)
-- Password is 'Admin@123'
INSERT INTO auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, 
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at
)
VALUES (
    '00000000-0000-0000-0000-000000000000',
    'a8b8c8d8-e8f8-a8b8-c8d8-e8f8a8b8c8d8',
    'authenticated',
    'authenticated',
    'admin@dineshelectronics.in',
    crypt('Admin@123', gen_salt('bf')),
    now(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Dinesh"}',
    now(),
    now()
) ON CONFLICT (id) DO NOTHING;

-- SEED PRIMARY ADMIN IN PUBLIC.ADMIN_USERS
INSERT INTO public.admin_users (id, email, role)
VALUES (
    'a8b8c8d8-e8f8-a8b8-c8d8-e8f8a8b8c8d8',
    'admin@dineshelectronics.in',
    'Super Admin'
) ON CONFLICT (id) DO NOTHING;

-- ROW LEVEL SECURITY (RLS) CONFIGURATION
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.uploaded_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.status_updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory ENABLE ROW LEVEL SECURITY;

-- POLICIES
-- Admin Users table policy: Authenticated users can select admin records
CREATE POLICY "Admins can view admins" ON public.admin_users FOR SELECT USING (
    auth.role() = 'authenticated'
);

-- Customers policies: public anonymous signup, admins full control
CREATE POLICY "Public anonymous customer signup" ON public.customers FOR INSERT WITH CHECK (true);
CREATE POLICY "Public anonymous customer select" ON public.customers FOR SELECT USING (true); -- needed for tracking page check
CREATE POLICY "Admins full control on customers" ON public.customers FOR ALL USING (
    auth.uid() IN (SELECT id FROM public.admin_users)
);

-- Service requests policies: public insert, public select (for tracking), admins full control
CREATE POLICY "Public request submission" ON public.service_requests FOR INSERT WITH CHECK (true);
CREATE POLICY "Public request select for track" ON public.service_requests FOR SELECT USING (true);
CREATE POLICY "Admins full control on requests" ON public.service_requests FOR ALL USING (
    auth.uid() IN (SELECT id FROM public.admin_users)
);

-- Uploaded images policies: public insert, public select, admins full control
CREATE POLICY "Public image upload" ON public.uploaded_images FOR INSERT WITH CHECK (true);
CREATE POLICY "Public image select" ON public.uploaded_images FOR SELECT USING (true);
CREATE POLICY "Admins full control on images" ON public.uploaded_images FOR ALL USING (
    auth.uid() IN (SELECT id FROM public.admin_users)
);

-- Status updates policies: public select, admins full control
CREATE POLICY "Public status select" ON public.status_updates FOR SELECT USING (true);
CREATE POLICY "Admins full control on status updates" ON public.status_updates FOR ALL USING (
    auth.uid() IN (SELECT id FROM public.admin_users)
);

-- Inventory policies: admins full control, public no access
CREATE POLICY "Admins full control on inventory" ON public.inventory FOR ALL USING (
    auth.uid() IN (SELECT id FROM public.admin_users)
);

-- STORAGE SETUP POLICIES FOR 'tv-images' BUCKET
-- Note: Create bucket 'tv-images' inside dashboard. Policies below:
-- 1. Allow public view
-- 2. Allow anonymous uploads
