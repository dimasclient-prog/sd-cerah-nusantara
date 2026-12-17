-- Script untuk membuat admin user pertama
-- Jalankan script ini di Supabase SQL Editor setelah user terdaftar

-- 1. Lihat semua user yang sudah terdaftar
-- SELECT id, email, created_at FROM auth.users ORDER BY created_at DESC;

-- 2. Set user sebagai admin (ganti 'admin@sekolah.com' dengan email Anda)
-- Cara 1: Jika user sudah ada
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::app_role
FROM auth.users
WHERE email = 'admin@sekolah.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Cara 2: Jika ingin set multiple admin
-- INSERT INTO public.user_roles (user_id, role)
-- SELECT id, 'admin'::app_role
-- FROM auth.users
-- WHERE email IN ('admin1@sekolah.com', 'admin2@sekolah.com')
-- ON CONFLICT (user_id, role) DO NOTHING;

-- 3. Verifikasi admin sudah ter-set
SELECT 
  u.id,
  u.email,
  p.full_name,
  ur.role,
  ur.created_at as role_assigned_at
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.user_id
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE ur.role = 'admin'
ORDER BY ur.created_at DESC;

-- 4. (Optional) Hapus role admin dari user
-- DELETE FROM public.user_roles 
-- WHERE user_id = (SELECT id FROM auth.users WHERE email = 'user@example.com')
-- AND role = 'admin';
