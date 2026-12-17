# Setup Admin untuk Dashboard

## Integrasi Supabase Sudah Lengkap ✅

Sistem login dan dashboard sudah terintegrasi dengan Supabase dengan fitur:
- ✅ Autentikasi (Login/Register)
- ✅ Role-based access (Admin/User)
- ✅ Protected routes untuk admin
- ✅ Database tables (news_articles, profiles, user_roles, gallery_images)
- ✅ Row Level Security (RLS) policies

## Cara Setup Admin Pertama

### Opsi 1: Via Supabase Dashboard (Recommended)

1. **Buka Supabase Dashboard**
   - Kunjungi: https://supabase.com/dashboard
   - Login dan pilih project Anda

2. **Buat User Baru**
   - Buka menu **Authentication** > **Users**
   - Klik **Add User** > **Create new user**
   - Masukkan:
     - Email: `admin@sekolah.com`
     - Password: `admin123` (atau password yang Anda inginkan)
     - Auto Confirm User: **Centang**
   - Klik **Create User**

3. **Set Role Admin**
   - Buka menu **SQL Editor**
   - Jalankan query berikut (ganti `USER_ID` dengan ID user yang baru dibuat):
   
   ```sql
   -- Cari user_id dari email
   SELECT id, email FROM auth.users WHERE email = 'admin@sekolah.com';
   
   -- Insert role admin (ganti YOUR_USER_ID dengan id dari query di atas)
   INSERT INTO public.user_roles (user_id, role)
   VALUES ('YOUR_USER_ID', 'admin')
   ON CONFLICT (user_id, role) DO NOTHING;
   ```

### Opsi 2: Via Aplikasi (Register + Manual Upgrade)

1. **Register User Baru**
   - Buka: http://localhost:8080/auth
   - Klik tab **Daftar**
   - Isi form registrasi
   - Klik **Daftar**

2. **Upgrade ke Admin via SQL**
   - Buka Supabase Dashboard > SQL Editor
   - Jalankan query:
   
   ```sql
   -- Lihat semua user
   SELECT u.id, u.email, p.full_name 
   FROM auth.users u
   LEFT JOIN public.profiles p ON u.id = p.user_id;
   
   -- Set user sebagai admin (ganti email sesuai user Anda)
   INSERT INTO public.user_roles (user_id, role)
   SELECT id, 'admin'::app_role
   FROM auth.users
   WHERE email = 'email@anda.com'
   ON CONFLICT (user_id, role) DO NOTHING;
   ```

## Cara Login sebagai Admin

1. Buka: http://localhost:8080/auth
2. Masukkan email dan password admin
3. Klik **Masuk**
4. Anda akan diarahkan ke halaman utama
5. Akses dashboard admin di: http://localhost:8080/manage

## Fitur Dashboard Admin

### 1. Dashboard Utama (`/manage`)
- Statistik total berita, galeri, user
- Quick actions untuk fitur utama

### 2. Kelola Berita (`/manage/berita`)
- Tambah berita baru
- Edit berita existing
- Hapus berita
- Kategori: Pengumuman, Kegiatan, Prestasi, Akademik, Informasi
- Status: Draft atau Dipublikasi
- Upload gambar
- Pencarian berita

### 3. Kelola Galeri (`/manage/galeri`)
- Upload foto kegiatan sekolah
- Kategorisasi foto
- Publikasi/unpublish foto

### 4. Kelola User (`/manage/pengguna`)
- Lihat semua user terdaftar
- Kelola role user

### 5. Pengaturan (`/manage/pengaturan`)
- Konfigurasi website
- Informasi sekolah

## Struktur Database

### Tables:
1. **auth.users** - User authentication (Supabase built-in)
2. **profiles** - User profile data
3. **user_roles** - User role assignments (admin/user)
4. **news_articles** - Berita sekolah
5. **gallery_images** - Galeri foto

### Security:
- Row Level Security (RLS) enabled
- Admin-only access untuk CRUD operations
- Public read access untuk published content

## Troubleshooting

### Tidak bisa login?
- Pastikan email dan password benar
- Cek di Supabase Dashboard > Authentication > Users
- Pastikan user sudah confirmed

### Login berhasil tapi tidak bisa akses dashboard?
- Pastikan user memiliki role 'admin' di table `user_roles`
- Jalankan query untuk cek role:
  ```sql
  SELECT u.email, ur.role 
  FROM auth.users u
  LEFT JOIN user_roles ur ON u.id = ur.user_id
  WHERE u.email = 'email@anda.com';
  ```

### Error saat create berita?
- Pastikan sudah login sebagai admin
- Cek browser console untuk error detail
- Pastikan RLS policies sudah ter-apply

## Environment Variables

Pastikan file `.env` sudah berisi:
```env
VITE_SUPABASE_PROJECT_ID=wutbigyidgxhcdsvhfhe
VITE_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VITE_SUPABASE_URL=https://wutbigyidgxhcdsvhfhe.supabase.co
```

## Testing

1. **Test Login**
   ```
   URL: http://localhost:8080/auth
   Email: admin@sekolah.com
   Password: [password yang Anda set]
   ```

2. **Test Dashboard Access**
   ```
   URL: http://localhost:8080/manage
   Expected: Dashboard dengan statistik
   ```

3. **Test Create Berita**
   ```
   URL: http://localhost:8080/manage/berita
   Action: Klik "Tambah Berita"
   Expected: Form untuk create berita baru
   ```

## Next Steps

1. ✅ Setup admin user pertama
2. ✅ Login dan test dashboard
3. ✅ Tambah berita pertama
4. ✅ Upload foto ke galeri
5. ✅ Deploy ke Vercel (sudah siap!)

---

**Catatan:** Sistem sudah production-ready dan siap di-deploy ke Vercel!
