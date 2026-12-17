-- ============================================
-- SCRIPT UNTUK MEMBUAT ADMIN USER
-- ============================================
-- Jalankan script ini di Supabase SQL Editor
-- Dashboard > SQL Editor > New Query

-- STEP 1: Lihat semua user yang sudah ada
SELECT 
  id,
  email,
  created_at,
  email_confirmed_at,
  raw_user_meta_data->>'full_name' as full_name
FROM auth.users
ORDER BY created_at DESC;

-- STEP 2: Cek user_roles yang sudah ada
SELECT 
  ur.id,
  u.email,
  ur.role,
  ur.created_at
FROM user_roles ur
JOIN auth.users u ON ur.user_id = u.id
ORDER BY ur.created_at DESC;

-- ============================================
-- CARA 1: Set user yang sudah ada menjadi admin
-- ============================================
-- Ganti 'admin@sekolah.com' dengan email user Anda

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::app_role
FROM auth.users
WHERE email = 'admin@sekolah.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Verifikasi admin sudah ter-set
SELECT 
  u.email,
  p.full_name,
  ur.role
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.user_id
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'admin@sekolah.com';

-- ============================================
-- CARA 2: Buat user baru langsung dengan admin role
-- ============================================
-- PENTING: Cara ini hanya untuk development/testing
-- Untuk production, gunakan signup form + upgrade manual

-- Buat user baru (ganti email dan password)
-- INSERT INTO auth.users (
--   instance_id,
--   id,
--   aud,
--   role,
--   email,
--   encrypted_password,
--   email_confirmed_at,
--   raw_user_meta_data,
--   created_at,
--   updated_at
-- ) VALUES (
--   '00000000-0000-0000-0000-000000000000',
--   gen_random_uuid(),
--   'authenticated',
--   'authenticated',
--   'admin@sekolah.com',
--   crypt('admin123', gen_salt('bf')), -- Password: admin123
--   now(),
--   '{"full_name": "Administrator"}'::jsonb,
--   now(),
--   now()
-- );

-- ============================================
-- TROUBLESHOOTING
-- ============================================

-- Cek apakah user sudah confirmed
SELECT 
  email,
  email_confirmed_at,
  CASE 
    WHEN email_confirmed_at IS NULL THEN 'Belum Confirmed'
    ELSE 'Sudah Confirmed'
  END as status
FROM auth.users
WHERE email = 'admin@sekolah.com';

-- Confirm user secara manual (jika belum confirmed)
UPDATE auth.users
SET email_confirmed_at = now()
WHERE email = 'admin@sekolah.com'
AND email_confirmed_at IS NULL;

-- Hapus role admin dari user (jika perlu)
DELETE FROM public.user_roles
WHERE user_id = (SELECT id FROM auth.users WHERE email = 'admin@sekolah.com')
AND role = 'admin';

-- Lihat semua admin
SELECT 
  u.email,
  p.full_name,
  ur.role,
  ur.created_at as admin_since
FROM user_roles ur
JOIN auth.users u ON ur.user_id = u.id
LEFT JOIN profiles p ON u.id = p.user_id
WHERE ur.role = 'admin'
ORDER BY ur.created_at DESC;

-- ============================================
-- QUICK SETUP (Copy-paste ini untuk setup cepat)
-- ============================================

-- PENTING: Jalankan SETUP_DATABASE.sql terlebih dahulu!
-- Jika table user_roles belum ada, buka file SETUP_DATABASE.sql

-- 1. Buat user via aplikasi (http://localhost:8081/auth)
--    atau via Supabase Dashboard > Authentication > Add User

-- 2. Jalankan query ini (ganti email):
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::app_role
FROM auth.users
WHERE email = 'GANTI_DENGAN_EMAIL_ANDA@example.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- 3. Confirm email (jika belum):
UPDATE auth.users
SET email_confirmed_at = now()
WHERE email = 'GANTI_DENGAN_EMAIL_ANDA@example.com'
AND email_confirmed_at IS NULL;

-- 4. Verifikasi:
SELECT 
  u.email,
  u.email_confirmed_at,
  ur.role
FROM auth.users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
WHERE u.email = 'GANTI_DENGAN_EMAIL_ANDA@example.com';
