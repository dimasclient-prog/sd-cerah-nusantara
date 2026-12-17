-- ============================================
-- VERIFIKASI DAN TROUBLESHOOTING USER
-- ============================================
-- Jalankan query ini untuk cek status user

-- 1. CEK APAKAH USER ADA
SELECT 
  id,
  email,
  created_at,
  email_confirmed_at,
  CASE 
    WHEN email_confirmed_at IS NULL THEN '❌ Belum Confirmed'
    ELSE '✅ Sudah Confirmed'
  END as status_email,
  raw_user_meta_data->>'full_name' as full_name
FROM auth.users
ORDER BY created_at DESC
LIMIT 10;

-- 2. CEK ROLE USER
SELECT 
  u.email,
  ur.role,
  CASE 
    WHEN ur.role = 'admin' THEN '✅ Admin'
    WHEN ur.role = 'user' THEN '👤 User Biasa'
    ELSE '❌ Tidak Ada Role'
  END as status_role
FROM auth.users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
ORDER BY u.created_at DESC
LIMIT 10;

-- 3. CEK USER SPESIFIK (ganti email)
SELECT 
  u.id,
  u.email,
  u.email_confirmed_at,
  u.created_at,
  p.full_name,
  ur.role
FROM auth.users u
LEFT JOIN profiles p ON u.id = p.user_id
LEFT JOIN user_roles ur ON u.id = ur.user_id
WHERE u.email = 'admin@sekolah.com';

-- ============================================
-- JIKA USER BELUM ADA, BUAT USER BARU
-- ============================================
-- CARA 1: Buat via Supabase Dashboard (RECOMMENDED)
-- 1. Buka Authentication > Users
-- 2. Klik Add User > Create new user
-- 3. Email: admin@sekolah.com
-- 4. Password: admin123
-- 5. ✅ Centang "Auto Confirm User"
-- 6. Klik Create User

-- CARA 2: Buat via SQL (ADVANCED - untuk testing saja)
-- UNCOMMENT script di bawah jika ingin buat via SQL

/*
-- Generate password hash untuk 'admin123'
-- Password akan di-hash dengan bcrypt
DO $$
DECLARE
  new_user_id UUID;
BEGIN
  -- Insert user ke auth.users
  INSERT INTO auth.users (
    instance_id,
    id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    raw_user_meta_data,
    raw_app_meta_data,
    created_at,
    updated_at,
    confirmation_token,
    recovery_token
  ) VALUES (
    '00000000-0000-0000-0000-000000000000',
    gen_random_uuid(),
    'authenticated',
    'authenticated',
    'admin@sekolah.com',
    crypt('admin123', gen_salt('bf')),
    now(),
    '{"full_name": "Administrator"}'::jsonb,
    '{"provider": "email", "providers": ["email"]}'::jsonb,
    now(),
    now(),
    '',
    ''
  )
  RETURNING id INTO new_user_id;
  
  -- Insert ke profiles
  INSERT INTO public.profiles (user_id, full_name)
  VALUES (new_user_id, 'Administrator');
  
  -- Insert role admin
  INSERT INTO public.user_roles (user_id, role)
  VALUES (new_user_id, 'admin');
  
  RAISE NOTICE 'User created with ID: %', new_user_id;
END $$;
*/

-- ============================================
-- JIKA USER SUDAH ADA TAPI BELUM CONFIRMED
-- ============================================
-- Jalankan query ini untuk confirm email

UPDATE auth.users
SET email_confirmed_at = now()
WHERE email = 'admin@sekolah.com'
AND email_confirmed_at IS NULL;

-- Verifikasi
SELECT 
  email,
  email_confirmed_at,
  CASE 
    WHEN email_confirmed_at IS NULL THEN '❌ Belum Confirmed'
    ELSE '✅ Sudah Confirmed'
  END as status
FROM auth.users
WHERE email = 'admin@sekolah.com';

-- ============================================
-- JIKA USER SUDAH ADA TAPI BELUM PUNYA ROLE ADMIN
-- ============================================

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::app_role
FROM auth.users
WHERE email = 'admin@sekolah.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Verifikasi
SELECT 
  u.email,
  ur.role,
  ur.created_at as role_assigned_at
FROM auth.users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
WHERE u.email = 'admin@sekolah.com';

-- ============================================
-- VERIFIKASI LENGKAP
-- ============================================
-- Jalankan query ini untuk cek semua sudah OK

SELECT 
  u.email,
  CASE 
    WHEN u.email_confirmed_at IS NULL THEN '❌ Email Belum Confirmed'
    ELSE '✅ Email Confirmed'
  END as status_email,
  CASE 
    WHEN ur.role = 'admin' THEN '✅ Role Admin'
    WHEN ur.role = 'user' THEN '⚠️ Role User (bukan admin)'
    ELSE '❌ Tidak Ada Role'
  END as status_role,
  p.full_name,
  u.created_at
FROM auth.users u
LEFT JOIN profiles p ON u.id = p.user_id
LEFT JOIN user_roles ur ON u.id = ur.user_id
WHERE u.email = 'admin@sekolah.com';

-- Expected result:
-- email              | status_email        | status_role    | full_name      | created_at
-- -------------------|---------------------|----------------|----------------|-------------------
-- admin@sekolah.com  | ✅ Email Confirmed  | ✅ Role Admin  | Administrator  | 2024-12-09 ...

-- ============================================
-- RESET PASSWORD (jika lupa password)
-- ============================================
-- Cara 1: Via Supabase Dashboard
-- 1. Buka Authentication > Users
-- 2. Klik user yang ingin direset
-- 3. Klik "Send password recovery email"

-- Cara 2: Update password langsung (TESTING ONLY)
/*
UPDATE auth.users
SET encrypted_password = crypt('admin123', gen_salt('bf'))
WHERE email = 'admin@sekolah.com';
*/

-- ============================================
-- HAPUS USER (jika ingin mulai dari awal)
-- ============================================
/*
DELETE FROM auth.users WHERE email = 'admin@sekolah.com';
-- Profiles dan user_roles akan otomatis terhapus karena ON DELETE CASCADE
*/

-- ============================================
-- CEK SEMUA ADMIN
-- ============================================
SELECT 
  u.email,
  p.full_name,
  ur.role,
  u.email_confirmed_at,
  u.created_at
FROM user_roles ur
JOIN auth.users u ON ur.user_id = u.id
LEFT JOIN profiles p ON u.id = p.user_id
WHERE ur.role = 'admin'
ORDER BY u.created_at DESC;
