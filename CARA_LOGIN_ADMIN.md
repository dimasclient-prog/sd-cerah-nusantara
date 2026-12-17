# Cara Login sebagai Admin - Step by Step

## Masalah: Tidak Bisa Login

Kemungkinan penyebab:
1. ❌ User belum dibuat di Supabase
2. ❌ User belum di-set sebagai admin
3. ❌ Email belum di-confirm
4. ❌ Password salah

## Solusi: Setup Admin User

### STEP 1: Buat User di Supabase Dashboard

1. **Buka Supabase Dashboard**
   - URL: https://supabase.com/dashboard
   - Login dengan akun Supabase Anda
   - Pilih project: `wutbigyidgxhcdsvhfhe`

2. **Buat User Baru**
   - Klik menu **Authentication** (ikon kunci di sidebar kiri)
   - Klik **Users**
   - Klik tombol **Add User** (pojok kanan atas)
   - Pilih **Create new user**
   
3. **Isi Form User**
   ```
   Email: admin@sekolah.com
   Password: admin123
   
   ✅ CENTANG: Auto Confirm User
   ```
   
4. **Klik Create User**

### STEP 2: Set User sebagai Admin

1. **Buka SQL Editor**
   - Klik menu **SQL Editor** di sidebar kiri
   - Klik **New Query**

2. **Copy-Paste Query Ini**
   ```sql
   -- Set user sebagai admin
   INSERT INTO public.user_roles (user_id, role)
   SELECT id, 'admin'::app_role
   FROM auth.users
   WHERE email = 'admin@sekolah.com'
   ON CONFLICT (user_id, role) DO NOTHING;
   
   -- Verifikasi
   SELECT 
     u.email,
     u.email_confirmed_at,
     ur.role
   FROM auth.users u
   LEFT JOIN user_roles ur ON u.id = ur.user_id
   WHERE u.email = 'admin@sekolah.com';
   ```

3. **Klik Run** atau tekan Ctrl+Enter

4. **Cek Hasil**
   - Harus muncul 1 row dengan:
     - email: admin@sekolah.com
     - email_confirmed_at: (ada tanggal)
     - role: admin

### STEP 3: Login ke Aplikasi

1. **Buka Browser**
   - URL: http://localhost:8081/auth

2. **Isi Form Login**
   ```
   Email: admin@sekolah.com
   Password: admin123
   ```

3. **Klik Masuk**

4. **Jika Berhasil**
   - Akan muncul toast "Berhasil masuk!"
   - Redirect ke dashboard: http://localhost:8081/manage

## Troubleshooting

### Error: "Email atau password salah"

**Penyebab:** User belum ada atau password salah

**Solusi:**
1. Cek di Supabase Dashboard > Authentication > Users
2. Pastikan user dengan email tersebut ada
3. Jika lupa password, reset via Dashboard:
   - Klik user > Send password recovery email
   - Atau hapus user dan buat ulang

### Error: "Email belum dikonfirmasi"

**Penyebab:** Email belum di-confirm

**Solusi:**
1. Buka Supabase Dashboard > SQL Editor
2. Jalankan query:
   ```sql
   UPDATE auth.users
   SET email_confirmed_at = now()
   WHERE email = 'admin@sekolah.com';
   ```

### Login Berhasil tapi Tidak Bisa Akses Dashboard

**Penyebab:** User belum punya role admin

**Solusi:**
1. Buka Supabase Dashboard > SQL Editor
2. Jalankan query:
   ```sql
   -- Cek role user
   SELECT u.email, ur.role
   FROM auth.users u
   LEFT JOIN user_roles ur ON u.id = ur.user_id
   WHERE u.email = 'admin@sekolah.com';
   
   -- Jika role NULL atau bukan admin, set sebagai admin
   INSERT INTO public.user_roles (user_id, role)
   SELECT id, 'admin'::app_role
   FROM auth.users
   WHERE email = 'admin@sekolah.com'
   ON CONFLICT (user_id, role) DO NOTHING;
   ```

### Halaman Login Blank atau Error

**Solusi:**
1. Buka Developer Tools (F12)
2. Lihat tab Console untuk error
3. Kemungkinan error:
   - **"Invalid API key"**: Cek file `.env`, pastikan VITE_SUPABASE_PUBLISHABLE_KEY benar
   - **"Network error"**: Cek koneksi internet
   - **CORS error**: Cek Supabase project settings

### Cara Cek Environment Variables

1. Buka file `.env` di root project
2. Pastikan berisi:
   ```env
   VITE_SUPABASE_PROJECT_ID=wutbigyidgxhcdsvhfhe
   VITE_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind1dGJpZ3lpZGd4aGNkc3ZoZmhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyNjExODEsImV4cCI6MjA4MDgzNzE4MX0.VjT68R8a53EW--M6XB-ZHzdAHvKu-witZ4W4FBgizWY
   VITE_SUPABASE_URL=https://wutbigyidgxhcdsvhfhe.supabase.co
   ```
3. Jika ada perubahan, restart dev server

## Quick Test

Setelah setup, test dengan:

1. **Test Login**
   ```
   URL: http://localhost:8081/auth
   Email: admin@sekolah.com
   Password: admin123
   ```

2. **Test Dashboard**
   ```
   URL: http://localhost:8081/manage
   Expected: Dashboard dengan statistik
   ```

3. **Test Create Berita**
   ```
   URL: http://localhost:8081/manage/berita
   Action: Klik "Tambah Berita"
   Expected: Form create berita
   ```

## Credentials Default

Setelah setup:
```
Email: admin@sekolah.com
Password: admin123
```

**PENTING:** Ganti password setelah login pertama!

## Alternatif: Buat User via Aplikasi

Jika tidak mau via Dashboard:

1. **Register via Aplikasi**
   - Buka: http://localhost:8081/auth
   - Klik tab "Daftar"
   - Isi form registrasi
   - Klik "Daftar"

2. **Upgrade ke Admin**
   - Buka Supabase Dashboard > SQL Editor
   - Jalankan query (ganti email):
     ```sql
     INSERT INTO public.user_roles (user_id, role)
     SELECT id, 'admin'::app_role
     FROM auth.users
     WHERE email = 'EMAIL_ANDA@example.com'
     ON CONFLICT (user_id, role) DO NOTHING;
     ```

3. **Confirm Email (jika perlu)**
   ```sql
   UPDATE auth.users
   SET email_confirmed_at = now()
   WHERE email = 'EMAIL_ANDA@example.com';
   ```

---

**Status:** ✅ Sistem siap digunakan setelah setup admin user
**Support:** Cek browser console (F12) untuk error detail
