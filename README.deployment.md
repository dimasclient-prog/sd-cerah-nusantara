# Deployment ke Vercel

## Persiapan

1. Pastikan Anda memiliki akun di [Vercel](https://vercel.com)
2. Install Vercel CLI (opsional):
   ```bash
   npm install -g vercel
   ```

## Cara Deploy

### Opsi 1: Deploy via Vercel Dashboard (Recommended)

1. Push kode Anda ke GitHub/GitLab/Bitbucket
2. Buka [Vercel Dashboard](https://vercel.com/dashboard)
3. Klik "Add New Project"
4. Import repository Anda
5. Tambahkan Environment Variables:
   - `VITE_SUPABASE_PROJECT_ID`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `VITE_SUPABASE_URL`
6. Klik "Deploy"

### Opsi 2: Deploy via Vercel CLI

1. Login ke Vercel:
   ```bash
   vercel login
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Untuk production:
   ```bash
   vercel --prod
   ```

## Environment Variables

Pastikan untuk menambahkan environment variables berikut di Vercel Dashboard:

- `VITE_SUPABASE_PROJECT_ID` - ID project Supabase Anda
- `VITE_SUPABASE_PUBLISHABLE_KEY` - Publishable key dari Supabase
- `VITE_SUPABASE_URL` - URL Supabase Anda

## Konfigurasi

File `vercel.json` sudah dikonfigurasi dengan:
- Build command: `npm run build`
- Output directory: `dist`
- SPA routing support (semua route diarahkan ke index.html)

## Setelah Deploy

1. Vercel akan memberikan URL production (misalnya: `https://your-project.vercel.app`)
2. Setiap push ke branch main akan otomatis trigger deployment baru
3. Preview deployments akan dibuat untuk setiap pull request

## Troubleshooting

Jika ada masalah:
1. Cek build logs di Vercel Dashboard
2. Pastikan semua environment variables sudah diset
3. Pastikan `npm run build` berjalan tanpa error di lokal
