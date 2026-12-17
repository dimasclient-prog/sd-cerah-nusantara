-- ============================================
-- BUAT ADMIN USER DENGAN CEPAT
-- ============================================
-- Copy-paste script ini ke Supabase SQL Editor
-- Akan membuat user admin@sekolah.com dengan password admin123

DO $$
DECLARE
  new_user_id UUID;
  user_exists BOOLEAN;
BEGIN
  -- Cek apakah user sudah ada
  SELECT EXISTS (
    SELECT 1 FROM auth.users WHERE email = 'admin@sekolah.com'
  ) INTO user_exists;
  
  IF user_exists THEN
    RAISE NOTICE 'User admin@sekolah.com sudah ada!';
    
    -- Ambil user_id yang sudah ada
    SELECT id INTO new_user_id FROM auth.users WHERE email = 'admin@sekolah.com';
    
    -- Confirm email jika belum
    UPDATE auth.users
    SET email_confirmed_at = COALESCE(email_confirmed_at, now())
    WHERE id = new_user_id;
    
    -- Set sebagai admin jika belum
    INSERT INTO public.user_roles (user_id, role)
    VALUES (new_user_id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
    
    -- Update password ke admin123
    UPDATE auth.users
    SET encrypted_password = crypt('admin123', gen_salt('bf')),
        updated_at = now()
    WHERE id = new_user_id;
    
    RAISE NOTICE 'User admin@sekolah.com sudah diupdate!';
    RAISE NOTICE 'Email: admin@sekolah.com';
    RAISE NOTICE 'Password: admin123';
    
  ELSE
    -- Buat user baru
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
    
    -- Buat profile
    INSERT INTO public.profiles (user_id, full_name)
    VALUES (new_user_id, 'Administrator');
    
    -- Set role admin
    INSERT INTO public.user_roles (user_id, role)
    VALUES (new_user_id, 'admin');
    
    RAISE NOTICE 'User baru berhasil dibuat!';
    RAISE NOTICE 'Email: admin@sekolah.com';
    RAISE NOTICE 'Password: admin123';
  END IF;
  
  -- Tampilkan hasil
  RAISE NOTICE '================================';
  RAISE NOTICE 'ADMIN USER SIAP DIGUNAKAN!';
  RAISE NOTICE '================================';
  RAISE NOTICE 'Login di: http://localhost:8081/auth';
  RAISE NOTICE 'Email: admin@sekolah.com';
  RAISE NOTICE 'Password: admin123';
  RAISE NOTICE '================================';
  
END $$;

-- Verifikasi user berhasil dibuat
SELECT 
  '✅ ADMIN USER BERHASIL DIBUAT!' as status,
  u.email,
  CASE 
    WHEN u.email_confirmed_at IS NOT NULL THEN '✅ Email Confirmed'
    ELSE '❌ Email Belum Confirmed'
  END as email_status,
  CASE 
    WHEN ur.role = 'admin' THEN '✅ Role Admin'
    ELSE '❌ Bukan Admin'
  END as role_status,
  p.full_name,
  u.created_at
FROM auth.users u
LEFT JOIN profiles p ON u.id = p.user_id
LEFT JOIN user_roles ur ON u.id = ur.user_id
WHERE u.email = 'admin@sekolah.com';

-- Jika hasil query di atas menunjukkan:
-- ✅ Email Confirmed
-- ✅ Role Admin
-- Maka user siap digunakan untuk login!
