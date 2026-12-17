# 🚀 Langkah Setup Lengkap - SD Terbaik Indonesia

## ❌ Error: "relation public.user_roles does not exist"

**Penyebab:** Database belum di-setup. Tables belum dibuat di Supabase.

**Solusi:** Ikuti langkah-langkah di bawah ini.

---

## 📋 LANGKAH 1: Setup Database

### 1.1 Buka Supabase Dashboard
- URL: https://supabase.com/dashboard
- Login dengan akun Supabase Anda
- Pilih project: `wutbigyidgxhcdsvhfhe`

### 1.2 Buka SQL Editor
- Klik menu **SQL Editor** di sidebar kiri
- Klik **New Query**

### 1.3 Jalankan Setup Database
1. Buka file `SETUP_DATABASE.sql` di project ini
2. **Copy SEMUA isi file** (Ctrl+A, Ctrl+C)
3. **Paste** ke SQL Editor di Supabase (Ctrl+V)
4. **Klik Run** atau tekan Ctrl+Enter
5. Tunggu sampai selesai (sekitar 5-10 detik)

### 1.4 Verifikasi Setup Berhasil
Setelah run, di bagian bawah akan muncul hasil query terakhir:
```
table_name       | status
-----------------|-----------
gallery_images   | ✅ Created
news_articles    | ✅ Created
profiles         | ✅ Created
user_roles       | ✅ Created
```

Jika semua ✅ Created, berarti setup database **BERHASIL**!

---

## 📋 LANGKAH 2: Buat Admin User

### 2.1 Buat User Baru

**Opsi A: Via Supabase Dashboard (Recommended)**

1. Klik menu **Authentication** > **Users**
2. Klik **Add User** > **Create new user**
3. Isi form:
   ```
   Email: admin@sekolah.com
   Password: admin123
   
   ✅ CENTANG: Auto Confirm User
   ```
4. Klik **Create User**

**Opsi B: Via Aplikasi**

1. Buka: http://localhost:8081/auth
2. Klik tab **Daftar**
3. Isi form registrasi
4. Klik **Daftar**

### 2.2 Set User sebagai Admin

1. Buka **SQL Editor** di Supabase
2. Jalankan query ini (ganti email jika perlu):

```sql
-- Set user sebagai admin
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::app_role
FROM auth.users
WHERE email = 'admin@sekolah.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Confirm email (jika belum)
UPDATE auth.users
SET email_confirmed_at = now()
WHERE email = 'admin@sekolah.com'
AND email_confirmed_at IS NULL;

-- Verifikasi
SELECT 
  u.email,
  u.email_confirmed_at,
  ur.role
FROM auth.users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
WHERE u.email = 'admin@sekolah.com';
```

3. Cek hasil query terakhir:
   ```
   email                | email_confirmed_at      | role
   ---------------------|-------------------------|-------
   admin@sekolah.com    | 2024-12-09 12:34:56+00  | admin
   ```

Jika muncul seperti di atas, berarti admin user **BERHASIL** dibuat!

---

## 📋 LANGKAH 3: Login ke Aplikasi

### 3.1 Buka Halaman Login
- URL: http://localhost:8081/auth

### 3.2 Login dengan Credentials
```
Email: admin@sekolah.com
Password: admin123
```

### 3.3 Klik Masuk

### 3.4 Jika Berhasil
- Muncul toast: "Berhasil masuk!"
- Redirect ke dashboard: http://localhost:8081/manage
- Bisa akses semua menu admin

---

## ✅ Checklist Setup

Pastikan semua langkah ini sudah dilakukan:

- [ ] Database tables sudah dibuat (SETUP_DATABASE.sql)
- [ ] User admin sudah dibuat di Supabase
- [ ] User sudah di-set sebagai admin (role = 'admin')
- [ ] Email sudah di-confirm (email_confirmed_at tidak NULL)
- [ ] Bisa login di http://localhost:8081/auth
- [ ] Bisa akses dashboard di http://localhost:8081/manage

---

## 🔧 Troubleshooting

### Error: "relation public.user_roles does not exist"
**Solusi:** Jalankan `SETUP_DATABASE.sql` di Supabase SQL Editor

### Error: "Email atau password salah"
**Solusi:** 
1. Cek di Supabase Dashboard > Authentication > Users
2. Pastikan user dengan email tersebut ada
3. Pastikan password benar (atau reset password)

### Error: "Email belum dikonfirmasi"
**Solusi:**
```sql
UPDATE auth.users
SET email_confirmed_at = now()
WHERE email = 'admin@sekolah.com';
```

### Login berhasil tapi tidak bisa akses dashboard
**Solusi:** User belum punya role admin
```sql
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::app_role
FROM auth.users
WHERE email = 'admin@sekolah.com'
ON CONFLICT (user_id, role) DO NOTHING;
```

### Halaman blank atau error
**Solusi:**
1. Buka Developer Tools (F12)
2. Lihat tab Console untuk error
3. Cek file `.env` sudah benar
4. Restart dev server

---

## 📁 File-file Penting

1. **SETUP_DATABASE.sql** - Setup database lengkap (WAJIB dijalankan pertama kali)
2. **CREATE_ADMIN_USER.sql** - Query untuk membuat admin user
3. **CARA_LOGIN_ADMIN.md** - Panduan login detail
4. **TEST_LOGIN.md** - Troubleshooting login

---

## 🎯 Quick Commands

### Cek apakah tables sudah ada
```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name IN ('profiles', 'user_roles', 'news_articles', 'gallery_images');
```

### Cek semua admin users
```sql
SELECT u.email, ur.role, u.email_confirmed_at
FROM auth.users u
JOIN user_roles ur ON u.id = ur.user_id
WHERE ur.role = 'admin';
```

### Reset password user
```sql
-- Via Supabase Dashboard:
-- Authentication > Users > Click user > Send password recovery email
```

---

## 📞 Support

Jika masih ada masalah:
1. Cek browser console (F12) untuk error detail
2. Cek Supabase logs: Dashboard > Logs
3. Screenshot error dan tanyakan

---

**Status:** ✅ Sistem siap digunakan setelah setup lengkap
**Estimasi waktu setup:** 5-10 menit
