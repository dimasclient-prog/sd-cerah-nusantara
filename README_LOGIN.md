# 🔐 Cara Login Admin - Solusi Cepat

## ❌ Error: "Email atau password salah"

### Solusi Tercepat (5 Menit)

#### **STEP 1: Buat Admin User Otomatis**

1. **Buka Supabase Dashboard**
   - URL: https://supabase.com/dashboard
   - Login dan pilih project Anda

2. **Buka SQL Editor**
   - Klik **SQL Editor** di sidebar kiri
   - Klik **New Query**

3. **Copy-Paste Script Ini**
   - Buka file `BUAT_ADMIN_CEPAT.sql`
   - Copy SEMUA isi file
   - Paste ke SQL Editor
   - **Klik Run**

4. **Lihat Hasil**
   - Di bagian bawah akan muncul:
   ```
   ✅ ADMIN USER BERHASIL DIBUAT!
   Email: admin@sekolah.com
   Password: admin123
   ```

#### **STEP 2: Login**

1. Buka: **http://localhost:8081/auth**
2. Masukkan:
   ```
   Email: admin@sekolah.com
   Password: admin123
   ```
3. Klik **Masuk**
4. Seharusnya berhasil dan redirect ke dashboard!

---

## 🔍 Jika Masih Error

### Cek Status User

1. Buka SQL Editor di Supabase
2. Jalankan query ini:

```sql
SELECT 
  u.email,
  CASE 
    WHEN u.email_confirmed_at IS NULL THEN '❌ Email Belum Confirmed'
    ELSE '✅ Email Confirmed'
  END as status_email,
  CASE 
    WHEN ur.role = 'admin' THEN '✅ Role Admin'
    ELSE '❌ Bukan Admin'
  END as status_role
FROM auth.users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
WHERE u.email = 'admin@sekolah.com';
```

### Hasil yang Benar:
```
email              | status_email        | status_role
-------------------|---------------------|-------------
admin@sekolah.com  | ✅ Email Confirmed  | ✅ Role Admin
```

### Jika Email Belum Confirmed:
```sql
UPDATE auth.users
SET email_confirmed_at = now()
WHERE email = 'admin@sekolah.com';
```

### Jika Bukan Admin:
```sql
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::app_role
FROM auth.users
WHERE email = 'admin@sekolah.com'
ON CONFLICT (user_id, role) DO NOTHING;
```

---

## 🎯 Checklist

Pastikan semua ini sudah OK:

- [ ] Database sudah di-setup (jalankan `SETUP_DATABASE.sql`)
- [ ] User admin sudah dibuat (jalankan `BUAT_ADMIN_CEPAT.sql`)
- [ ] Email sudah confirmed (✅ Email Confirmed)
- [ ] Role sudah admin (✅ Role Admin)
- [ ] Dev server running di http://localhost:8081
- [ ] File `.env` sudah benar

---

## 🚨 Troubleshooting Cepat

### 1. Cek apakah dev server running
```bash
# Cek di terminal, harus ada output:
# ➜  Local:   http://localhost:8081/
```

### 2. Cek file .env
Pastikan file `.env` berisi:
```env
VITE_SUPABASE_URL=https://wutbigyidgxhcdsvhfhe.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind1dGJpZ3lpZGd4aGNkc3ZoZmhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyNjExODEsImV4cCI6MjA4MDgzNzE4MX0.VjT68R8a53EW--M6XB-ZHzdAHvKu-witZ4W4FBgizWY
```

### 3. Cek browser console
- Tekan F12
- Lihat tab Console
- Cek apakah ada error merah

### 4. Hard refresh browser
- Windows: Ctrl + Shift + R
- Mac: Cmd + Shift + R

### 5. Restart dev server
```bash
# Stop server (Ctrl+C)
# Start lagi
npm run dev
```

---

## 📞 Masih Bermasalah?

Jalankan query ini dan screenshot hasilnya:

```sql
-- Cek user ada atau tidak
SELECT 
  u.id,
  u.email,
  u.email_confirmed_at,
  p.full_name,
  ur.role
FROM auth.users u
LEFT JOIN profiles p ON u.id = p.user_id
LEFT JOIN user_roles ur ON u.id = ur.user_id
WHERE u.email = 'admin@sekolah.com';
```

Jika tidak ada hasil (0 rows), berarti user belum dibuat.
Jalankan `BUAT_ADMIN_CEPAT.sql` lagi.

---

## ✅ Setelah Berhasil Login

Anda bisa akses:
- Dashboard: http://localhost:8081/manage
- Kelola Berita: http://localhost:8081/manage/berita
- Kelola Galeri: http://localhost:8081/manage/galeri

---

**Credentials Default:**
```
Email: admin@sekolah.com
Password: admin123
```

**PENTING:** Ganti password setelah login pertama kali!
