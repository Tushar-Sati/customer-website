-- 1. DELETE CORRUPT MANUAL SEED USER FROM AUTH AND PUBLIC SCHEMAS
DELETE FROM auth.users WHERE email = 'admin@dineshelectronics.in';
DELETE FROM public.admin_users WHERE email = 'admin@dineshelectronics.in';

-- 2. INSERT PROPER USER RECORD IN AUTH.USERS WITH REQUIRED FIELDS FOR GOTRUE
-- Password is 'Admin@123'
INSERT INTO auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, 
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, 
    recovery_token, email_change_token_new, email_change, is_super_admin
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
    now(), '', '', '', '', false
) ON CONFLICT (id) DO NOTHING;

-- 3. INSERT THE CORRESPONDING IDENTITY RECORD
INSERT INTO auth.identities (
    id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
) VALUES (
    'a8b8c8d8-e8f8-a8b8-c8d8-e8f8a8b8c8d8',
    'a8b8c8d8-e8f8-a8b8-c8d8-e8f8a8b8c8d8',
    '{"sub": "a8b8c8d8-e8f8-a8b8-c8d8-e8f8a8b8c8d8", "email": "admin@dineshelectronics.in"}'::jsonb,
    'email',
    'a8b8c8d8-e8f8-a8b8-c8d8-e8f8a8b8c8d8',
    now(), now(), now()
) ON CONFLICT DO NOTHING;

-- 4. SEED THE USER IN PUBLIC.ADMIN_USERS
INSERT INTO public.admin_users (id, email, role)
VALUES (
    'a8b8c8d8-e8f8-a8b8-c8d8-e8f8a8b8c8d8',
    'admin@dineshelectronics.in',
    'Super Admin'
) ON CONFLICT (id) DO NOTHING;
