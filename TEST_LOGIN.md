# Test Akses Halaman Login

## Server Berjalan di Port 8081

Development server sekarang berjalan di: **http://localhost:8081/**

## Cara Akses Halaman Login

### Opsi 1: Via URL Langsung
Buka browser dan ketik:
```
http://localhost:8081/auth
```

### Opsi 2: Via Tombol Login di Header
1. Buka: http://localhost:8081/
2. Klik tombol **Login** di header (pojok kanan atas)

### Opsi 3: Via Dashboard (akan redirect ke login)
1. Buka: http://localhost:8081/manage
2. Akan otomatis redirect ke halaman login

## Troubleshooting

### Halaman Blank atau Error?

1. **Cek Console Browser**
   - Buka Developer Tools (F12)
   - Lihat tab Console untuk error
   - Lihat tab Network untuk failed requests

2. **Cek Environment Variables**
   - Pastikan file `.env` ada
   - Pastikan berisi:
     ```
     VITE_SUPABASE_URL=https://wutbigyidgxhcdsvhfhe.supabase.co
     VITE_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
     ```

3. **Restart Development Server**
   - Stop server (Ctrl+C di terminal)
   - Jalankan lagi: `npm run dev`

4. **Clear Browser Cache**
   - Hard refresh: Ctrl+Shift+R (Windows) atau Cmd+Shift+R (Mac)
   - Atau buka Incognito/Private window

### Error "Cannot read properties of undefined"?

Kemungkinan Supabase client belum ter-initialize. Cek:
1. File `.env` ada dan benar
2. Restart dev server setelah edit `.env`
3. Cek browser console untuk error detail

### Halaman 404 Not Found?

1. Pastikan URL benar: `http://localhost:8081/auth` (bukan `/login`)
2. Cek apakah dev server masih running
3. Cek port yang digunakan (bisa berubah jika port 8080 terpakai)

## Test Credentials (Setelah Setup Admin)

Setelah membuat admin user di Supabase:
```
Email: admin@sekolah.com
Password: [password yang Anda set]
```

## Expected Behavior

### Halaman Login (`/auth`)
- Tampil form login dengan 2 tab: "Masuk" dan "Daftar"
- Logo sekolah di atas
- Input email dan password
- Tombol "Masuk" atau "Daftar"

### Setelah Login Berhasil
- Redirect ke halaman home (`/`)
- Bisa akses dashboard di `/manage`

### Jika Belum Login
- Akses `/manage` akan redirect ke `/auth`
- Akses `/manage/berita` akan redirect ke `/auth`

## Quick Test

Jalankan di browser console:
```javascript
// Test 1: Cek Supabase client
console.log(window.location.href);

// Test 2: Cek routing
console.log('Current path:', window.location.pathname);
```

---

**Status Server:** ✅ Running di http://localhost:8081/
**Halaman Login:** ✅ http://localhost:8081/auth
**Tombol Login:** ✅ Sudah ditambahkan di header
