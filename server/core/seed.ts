import { generateId, hashPassword } from "./security";
import type { AppEnv, DbAdapter } from "./types";

const PERMISSIONS: Array<{ id: string; slug: string; name: string; module: string; description: string }> = [
  { id: "perm_dashboard_view", slug: "dashboard.view", name: "Lihat Dashboard", module: "Dashboard", description: "Melihat ringkasan statistik dan aktivitas CMS" },
  { id: "perm_posts_view", slug: "posts.view", name: "Lihat Artikel", module: "Konten", description: "Melihat daftar artikel dan berita" },
  { id: "perm_posts_create", slug: "posts.create", name: "Buat Artikel", module: "Konten", description: "Membuat artikel atau berita baru" },
  { id: "perm_posts_edit_own", slug: "posts.edit_own", name: "Edit Artikel Sendiri", module: "Konten", description: "Mengedit artikel yang dibuat sendiri" },
  { id: "perm_posts_edit", slug: "posts.edit", name: "Edit Semua Artikel", module: "Konten", description: "Mengedit artikel milik semua penulis" },
  { id: "perm_posts_publish", slug: "posts.publish", name: "Publikasikan Artikel", module: "Konten", description: "Mempublikasikan, unpublish, dan menjadwalkan artikel" },
  { id: "perm_posts_delete", slug: "posts.delete", name: "Hapus Artikel", module: "Konten", description: "Menghapus artikel dari database" },
  { id: "perm_categories_manage", slug: "categories.manage", name: "Kelola Kategori", module: "Konten", description: "Tambah, edit, dan hapus kategori berita" },
  { id: "perm_pages_manage", slug: "pages.manage", name: "Kelola Halaman Statis", module: "Konten", description: "Membuat, mengedit, dan mempublikasikan halaman statis" },
  { id: "perm_menus_manage", slug: "menus.manage", name: "Kelola Menu Navigasi", module: "Konten", description: "Mengatur menu dan submenu website" },
  { id: "perm_profile_manage", slug: "profile.manage", name: "Kelola Profil Sekolah", module: "Profil Sekolah", description: "Mengelola identitas, visi misi, kepala sekolah, guru, dan fasilitas" },
  { id: "perm_media_upload", slug: "media.upload", name: "Unggah Media", module: "Media", description: "Mengunggah foto, video, dan dokumen ke Media Library" },
  { id: "perm_media_delete", slug: "media.delete", name: "Hapus Media", module: "Media", description: "Menghapus file dari Media Library" },
  { id: "perm_gallery_manage", slug: "gallery.manage", name: "Kelola Galeri", module: "Media", description: "Mengelola album foto dan galeri video" },
  { id: "perm_achievements_manage", slug: "achievements.manage", name: "Kelola Prestasi", module: "Prestasi", description: "Mengelola prestasi siswa dan sekolah" },
  { id: "perm_ppdb_manage", slug: "ppdb.manage", name: "Kelola PPDB", module: "PPDB", description: "Mengelola informasi, syarat, dan jadwal PPDB" },
  { id: "perm_seo_manage", slug: "seo.manage", name: "Kelola SEO Global", module: "Pengaturan", description: "Mengatur meta default, sitemap, dan robots.txt" },
  { id: "perm_users_manage", slug: "users.manage", name: "Kelola Pengguna", module: "Pengaturan", description: "Menambah, mengedit, dan menonaktifkan pengguna" },
  { id: "perm_roles_manage", slug: "roles.manage", name: "Kelola Role & Permission", module: "Pengaturan", description: "Mengatur hak akses masing-masing role" },
  { id: "perm_settings_manage", slug: "settings.manage", name: "Kelola Pengaturan Sistem", module: "Pengaturan", description: "Mengatur identitas website dan konfigurasi sistem" },
];

const ROLES = [
  { id: "role_super_admin", slug: "super_admin", name: "Super Admin", description: "Akses penuh seluruh fitur, pengguna, role, dan sistem." },
  { id: "role_administrator", slug: "administrator", name: "Administrator", description: "Mengelola seluruh konten, profil sekolah, media, PPDB, dan pengguna non-Super Admin." },
  { id: "role_editor", slug: "editor", name: "Editor", description: "Membuat, mengedit, dan mempublikasikan berita, halaman, galeri, serta prestasi." },
  { id: "role_author", slug: "author", name: "Author", description: "Membuat artikel baru, mengedit artikel miliknya, dan menyimpan sebagai draft." },
];

const ROLE_PERMISSION_MAP: Record<string, string[]> = {
  role_super_admin: PERMISSIONS.map((p) => p.id),
  role_administrator: PERMISSIONS.filter((p) => p.id !== "perm_roles_manage" && p.id !== "perm_settings_manage").map((p) => p.id),
  role_editor: [
    "perm_dashboard_view",
    "perm_posts_view",
    "perm_posts_create",
    "perm_posts_edit_own",
    "perm_posts_edit",
    "perm_posts_publish",
    "perm_categories_manage",
    "perm_pages_manage",
    "perm_media_upload",
    "perm_gallery_manage",
    "perm_achievements_manage",
  ],
  role_author: [
    "perm_dashboard_view",
    "perm_posts_view",
    "perm_posts_create",
    "perm_posts_edit_own",
    "perm_media_upload",
  ],
};

export async function ensureSeeded(db: DbAdapter, env: AppEnv): Promise<void> {
  const roleCount = await db.prepare("SELECT COUNT(*) as cnt FROM roles").first<{ cnt: number }>();
  if ((roleCount?.cnt ?? 0) > 0) {
    return;
  }

  for (const role of ROLES) {
    await db
      .prepare("INSERT OR IGNORE INTO roles (id, slug, name, description, is_system) VALUES (?, ?, ?, ?, 1)")
      .bind(role.id, role.slug, role.name, role.description)
      .run();
  }

  for (const perm of PERMISSIONS) {
    await db
      .prepare("INSERT OR IGNORE INTO permissions (id, slug, name, module, description) VALUES (?, ?, ?, ?, ?)")
      .bind(perm.id, perm.slug, perm.name, perm.module, perm.description)
      .run();
  }

  for (const [roleId, permIds] of Object.entries(ROLE_PERMISSION_MAP)) {
    for (const permId of permIds) {
      await db
        .prepare("INSERT OR IGNORE INTO role_permissions (role_id, permission_id) VALUES (?, ?)")
        .bind(roleId, permId)
        .run();
    }
  }

  // Optional initial super admin from env (never hardcoded!)
  if (env.ADMIN_INITIAL_PASSWORD && env.ADMIN_INITIAL_PASSWORD.trim().length >= 8) {
    const adminEmail = (env.ADMIN_INITIAL_EMAIL || "admin@sdcerahnusantara.sch.id").trim().toLowerCase();
    const passHash = await hashPassword(env.ADMIN_INITIAL_PASSWORD.trim());
    await db
      .prepare("INSERT OR IGNORE INTO users (id, email, password_hash, full_name, role_id, is_active) VALUES (?, ?, ?, ?, ?, 1)")
      .bind("user_initial_super_admin", adminEmail, passHash, "Administrator Utama", "role_super_admin")
      .run();
  }

  // Seed categories
  const categories = [
    { id: "cat_pengumuman", name: "Pengumuman", slug: "pengumuman", description: "Pengumuman resmi sekolah", color: "#2563EB" },
    { id: "cat_kegiatan", name: "Kegiatan", slug: "kegiatan", description: "Dokumentasi kegiatan belajar dan ekstrakurikuler", color: "#059669" },
    { id: "cat_prestasi", name: "Prestasi", slug: "prestasi", description: "Berita kejuaraan dan prestasi siswa", color: "#D97706" },
    { id: "cat_akademik", name: "Akademik", slug: "akademik", description: "Informasi kurikulum dan program akademik", color: "#EA580C" },
    { id: "cat_informasi", name: "Informasi", slug: "informasi", description: "Informasi umum untuk orang tua dan siswa", color: "#0284C7" },
  ];
  for (const c of categories) {
    await db
      .prepare("INSERT OR IGNORE INTO categories (id, name, slug, description, color) VALUES (?, ?, ?, ?, ?)")
      .bind(c.id, c.name, c.slug, c.description, c.color)
      .run();
  }

  // Seed school_profile
  await db
    .prepare(`INSERT OR IGNORE INTO school_profile (
      id, school_name, npsn, accreditation, founded_year, land_area, curriculum,
      address, phone, email, website, operational_hours,
      logo_url, building_photo_url, history_text, vision, missions_json, goals_json,
      principal_name, principal_title, principal_photo_url, principal_greeting, principal_education,
      student_count, classroom_count
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(
      "main",
      "SD Cerah Nusantara",
      "20104567",
      "A (Unggul)",
      "1985",
      "3.500 m²",
      "Kurikulum Merdeka",
      "Jl. Pendidikan No. 123, Kelurahan Harapan, Kec. Pamekasan, Jawa Timur 69317",
      "(0324) 321-456",
      "info@sdcerahnusantara.sch.id",
      "https://sd-cerah-nusantara.dimas-client.workers.dev",
      "Senin - Sabtu, 07:00 - 14:00 WIB",
      "/favicon.ico",
      "/images/school/campus.jpg",
      "SD Cerah Nusantara didirikan pada tahun 1985 sebagai lembaga pendidikan dasar yang berkomitmen menghadirkan pembelajaran aktif, berkarakter, dan ramah anak.\n\nSelama hampir empat dekade, SD Cerah Nusantara telah meluluskan ribuan peserta didik yang berprestasi di bidang akademik, seni, olahraga, maupun pembinaan karakter religius. Dengan dukungan guru profesional dan fasilitas belajar yang memadai, kami terus berinovasi menyiapkan generasi yang tangguh menghadapi tantangan masa depan.",
      "Mewujudkan sekolah yang unggul dalam prestasi, berkarakter mulia, beriman, dan berwawasan lingkungan untuk membentuk generasi penerus bangsa yang berkualitas.",
      JSON.stringify([
        "Melaksanakan pembelajaran yang aktif, kreatif, efektif, dan menyenangkan berbasis Kurikulum Merdeka.",
        "Menanamkan nilai-nilai religius, moral, dan karakter bangsa dalam setiap aspek kehidupan sekolah.",
        "Mengembangkan potensi siswa secara optimal melalui kegiatan intrakurikuler dan ekstrakurikuler.",
        "Membekali siswa dengan literasi digital dan keterampilan abad ke-21.",
        "Membangun kerjasama harmonis antara sekolah, orang tua, dan masyarakat.",
        "Menciptakan lingkungan sekolah yang bersih, sehat, aman, dan ramah anak.",
      ]),
      JSON.stringify([
        "Meningkatkan capaian literasi dan numerasi peserta didik secara berkelanjutan.",
        "Mempertahankan akreditasi A (Unggul) melalui penjaminan mutu internal yang konsisten.",
        "Mendorong partisipasi dan prestasi siswa di tingkat kabupaten, provinsi, dan nasional.",
        "Menghadirkan ekosistem belajar digital dan lingkungan hijau yang nyaman.",
      ]),
      "Drs. Ahmad Sudirman, M.Pd.",
      "Kepala Sekolah",
      "/images/school/principal.jpg",
      "Assalamu'alaikum warahmatullahi wabarakatuh. Selamat datang di website resmi SD Cerah Nusantara. Website ini menjadi jembatan informasi antara sekolah, orang tua siswa, dan masyarakat dalam mendukung pendidikan dasar yang berkualitas, berkarakter, dan menyenangkan.",
      "S2 Manajemen Pendidikan",
      "450+",
      "18"
    )
    .run();

  // Seed default static pages preserving existing URLs
  const staticPages = [
    {
      id: "page_tentang",
      title: "Tentang Sekolah",
      slug: "profil/tentang",
      excerpt: "Mengenal lebih dekat profil, sejarah, dan data resmi SD Cerah Nusantara.",
      content: "<p>SD Cerah Nusantara adalah sekolah dasar terakreditasi A yang berkomitmen menghadirkan lingkungan belajar yang aman, inspiratif, dan berprestasi bagi seluruh peserta didik.</p><h2>Komitmen Pendidikan Dasar</h2><p>Dengan pendekatan Kurikulum Merdeka dan pembiasaan karakter positif setiap hari, siswa didorong untuk berkembang secara akademik, sosial, dan emosional.</p>",
      featured_image: "/images/school/campus.jpg",
      featured_image_alt: "Gedung SD Cerah Nusantara",
      template: "profile",
      is_system: 1,
    },
    {
      id: "page_visi_misi",
      title: "Visi & Misi",
      slug: "profil/visi-misi",
      excerpt: "Visi, misi, nilai utama, dan tujuan jangka panjang SD Cerah Nusantara.",
      content: "<p>Visi dan misi SD Cerah Nusantara menjadi landasan utama penyusunan program pembelajaran, pembinaan karakter, serta pengembangan fasilitas sekolah.</p>",
      featured_image: "/images/school/classroom.jpg",
      featured_image_alt: "Kegiatan belajar siswa",
      template: "vision",
      is_system: 1,
    },
    {
      id: "page_struktur",
      title: "Struktur Organisasi",
      slug: "profil/struktur",
      excerpt: "Bagan organisasi dan pembagian tugas pimpinan serta tenaga kependidikan.",
      content: "<p>Struktur organisasi SD Cerah Nusantara disusun untuk memastikan tata kelola sekolah berjalan efektif, akuntabel, dan kolaboratif bersama Komite Sekolah.</p>",
      featured_image: "/images/school/campus.jpg",
      featured_image_alt: "Struktur organisasi SD Cerah Nusantara",
      template: "default",
      is_system: 1,
    },
    {
      id: "page_kurikulum",
      title: "Kurikulum & Program Belajar",
      slug: "akademik/kurikulum",
      excerpt: "Implementasi Kurikulum Merdeka, projek penguatan profil pelajar Pancasila, dan ekstrakurikuler.",
      content: "<h2>Kurikulum Merdeka</h2><p>SD Cerah Nusantara menerapkan Kurikulum Merdeka yang berpusat pada peserta didik dengan penguatan literasi, numerasi, dan Projek Penguatan Profil Pelajar Pancasila (P5).</p><h3>Ekstrakurikuler Unggulan</h3><ul><li>Pramuka & Kepemimpinan</li><li>Olimpiade Sains & Matematika</li><li>Seni Tari & Paduan Suara</li><li>Olahraga Prestasi & Bela Diri</li></ul>",
      featured_image: "/images/school/classroom.jpg",
      featured_image_alt: "Pembelajaran aktif di kelas",
      template: "default",
      is_system: 1,
    },
    {
      id: "page_fasilitas",
      title: "Fasilitas Sekolah",
      slug: "fasilitas",
      excerpt: "Sarana dan prasarana penunjang pembelajaran modern di SD Cerah Nusantara.",
      content: "<p>Seluruh ruang belajar dan sarana pendukung di SD Cerah Nusantara dirawat secara berkala demi kenyamanan dan keselamatan siswa.</p>",
      featured_image: "/images/school/campus.jpg",
      featured_image_alt: "Fasilitas kampus SD Cerah Nusantara",
      template: "facilities",
      is_system: 1,
    },
    {
      id: "page_kontak",
      title: "Kontak Sekolah",
      slug: "kontak",
      excerpt: "Alamat, nomor telepon, email resmi, dan jam layanan tata usaha SD Cerah Nusantara.",
      content: "<p>Silakan menghubungi tata usaha atau panitia informasi sekolah melalui kanal resmi di bawah ini pada jam kerja.</p>",
      featured_image: "/images/school/campus.jpg",
      featured_image_alt: "Lokasi SD Cerah Nusantara",
      template: "contact",
      is_system: 1,
    },
  ];
  for (const page of staticPages) {
    await db
      .prepare(`INSERT OR IGNORE INTO pages (
        id, title, slug, excerpt, content, featured_image, featured_image_alt, template, status, meta_title, meta_description, is_system
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?, ?)`)
      .bind(
        page.id,
        page.title,
        page.slug,
        page.excerpt,
        page.content,
        page.featured_image,
        page.featured_image_alt,
        page.template,
        `${page.title} - SD Cerah Nusantara`,
        page.excerpt,
        page.is_system
      )
      .run();
  }

  // Seed navigation_menus
  const headerMenus = [
    { id: "nav_beranda", label: "Beranda", url: "/", parent_id: null, location: "header", sort_order: 1 },
    { id: "nav_profil", label: "Profil", url: "#", parent_id: null, location: "header", sort_order: 2 },
    { id: "nav_profil_tentang", label: "Tentang Sekolah", url: "/profil/tentang", parent_id: "nav_profil", location: "header", sort_order: 1 },
    { id: "nav_profil_visi", label: "Visi & Misi", url: "/profil/visi-misi", parent_id: "nav_profil", location: "header", sort_order: 2 },
    { id: "nav_profil_struktur", label: "Struktur Organisasi", url: "/profil/struktur", parent_id: "nav_profil", location: "header", sort_order: 3 },
    { id: "nav_profil_guru", label: "Guru & Staff", url: "/profil/guru-staff", parent_id: "nav_profil", location: "header", sort_order: 4 },
    { id: "nav_akademik", label: "Akademik", url: "#", parent_id: null, location: "header", sort_order: 3 },
    { id: "nav_ak_kurikulum", label: "Kurikulum", url: "/akademik/kurikulum", parent_id: "nav_akademik", location: "header", sort_order: 1 },
    { id: "nav_ak_kalender", label: "Kalender Akademik", url: "/akademik/kalender", parent_id: "nav_akademik", location: "header", sort_order: 2 },
    { id: "nav_ak_jadwal", label: "Jadwal Pelajaran", url: "/akademik/jadwal", parent_id: "nav_akademik", location: "header", sort_order: 3 },
    { id: "nav_prestasi", label: "Prestasi", url: "/prestasi", parent_id: null, location: "header", sort_order: 4 },
    { id: "nav_ppdb", label: "PPDB", url: "/ppdb", parent_id: null, location: "header", sort_order: 5 },
    { id: "nav_berita", label: "Berita", url: "/berita", parent_id: null, location: "header", sort_order: 6 },
    { id: "nav_galeri", label: "Galeri", url: "/galeri", parent_id: null, location: "header", sort_order: 7 },
    { id: "nav_kontak", label: "Kontak", url: "/kontak", parent_id: null, location: "header", sort_order: 8 },
  ];
  for (const m of headerMenus) {
    await db
      .prepare("INSERT OR IGNORE INTO navigation_menus (id, label, url, parent_id, location, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, 1)")
      .bind(m.id, m.label, m.url, m.parent_id, m.location, m.sort_order)
      .run();
  }

  // Seed PPDB settings
  await db
    .prepare(`INSERT OR IGNORE INTO ppdb_settings (
      id, academic_year, title, description, requirements_json, schedule_json,
      quota, contact_info, registration_url, banner_image_url, registration_period, min_age, fee_info, is_active
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`)
    .bind(
      "main",
      "2026/2027",
      "Penerimaan Peserta Didik Baru (PPDB)",
      "Pendaftaran peserta didik baru kelas 1 SD Cerah Nusantara dibuka secara transparan dan gratis tanpa pungutan biaya pendaftaran.",
      JSON.stringify([
        "Fotokopi Akta Kelahiran (2 lembar)",
        "Fotokopi Kartu Keluarga (2 lembar)",
        "Fotokopi KTP Orang Tua/Wali (2 lembar)",
        "Pas foto 3x4 berwarna (4 lembar)",
        "Surat Keterangan Sehat dari Puskesmas/Dokter",
        "Ijazah / Surat Keterangan TK atau PAUD (jika ada)",
      ]),
      JSON.stringify([
        { date: "1 Januari - 31 Maret 2026", title: "Pendaftaran Online & Offline", description: "Pengisian formulir dan pengumpulan dokumen persyaratan" },
        { date: "1 - 15 April 2026", title: "Verifikasi Dokumen", description: "Pengecekan kelengkapan berkas oleh panitia PPDB" },
        { date: "20 - 25 April 2026", title: "Pemetaan Kesiapan Belajar", description: "Observasi ramah anak bersama tim guru" },
        { date: "1 Mei 2026", title: "Pengumuman Hasil Seleksi", description: "Pengumuman resmi di website dan papan informasi sekolah" },
        { date: "5 - 15 Mei 2026", title: "Daftar Ulang", description: "Konfirmasi daftar ulang peserta didik yang diterima" },
      ]),
      "90 Siswa (3 Rombongan Belajar)",
      "Panitia PPDB: (0324) 321-456 / WhatsApp 0812-3456-7890",
      "https://sd-cerah-nusantara.dimas-client.workers.dev/ppdb",
      "/images/school/campus.jpg",
      "1 Januari - 31 Maret 2026",
      "6 Tahun per 1 Juli 2026",
      "GRATIS (Tanpa Biaya Pendaftaran)"
    )
    .run();

  // Seed Site Settings
  const settings = [
    ["site_title", "SD Cerah Nusantara", "identity"],
    ["site_tagline", "Mendidik dengan Hati, Membangun Generasi Unggul", "identity"],
    ["site_subtitle", "Sekolah Dasar Negeri Terakreditasi A", "identity"],
    ["default_meta_title", "SD Cerah Nusantara - Sekolah Dasar Negeri Terakreditasi A", "seo"],
    ["default_meta_description", "Website resmi SD Cerah Nusantara. Informasi profil sekolah, kurikulum, prestasi siswa, berita kegiatan, galeri, dan PPDB.", "seo"],
    ["default_og_image", "/images/school/campus.jpg", "seo"],
    ["favicon_url", "/favicon.ico", "seo"],
    ["logo_url", "/favicon.ico", "identity"],
    ["robots_allow_indexing", "true", "seo"],
    ["canonical_base_url", "https://sd-cerah-nusantara.dimas-client.workers.dev", "seo"],
    ["social_facebook", "", "social"],
    ["social_instagram", "", "social"],
    ["social_youtube", "", "social"],
    ["maintenance_mode", "false", "system"],
    ["articles_per_page", "9", "system"],
  ];
  for (const [key, value, group] of settings) {
    await db
      .prepare("INSERT OR IGNORE INTO site_settings (key, value, group_name) VALUES (?, ?, ?)")
      .bind(key, value, group)
      .run();
  }

  // Seed initial teachers
  const teachers = [
    { id: "tch_1", full_name: "Drs. Ahmad Sudirman, M.Pd.", nip: "196508151990031005", position: "Kepala Sekolah", category: "kepala_sekolah", subject: "Manajemen Pendidikan", education: "S2 Manajemen Pendidikan", bio: "Memimpin pengembangan mutu akademik dan karakter siswa SD Cerah Nusantara.", photo_url: "/images/school/principal.jpg", sort_order: 1 },
    { id: "tch_2", full_name: "Siti Rahayu, S.Pd.", nip: "197203201995032001", position: "Guru Kelas I-A", category: "guru_kelas", subject: "Tematik Kelas I", education: "S1 PGSD", bio: "Berpengalaman mendampingi literasi awal peserta didik kelas rendah.", photo_url: "/images/school/classroom.jpg", sort_order: 2 },
    { id: "tch_3", full_name: "Budi Santoso, S.Pd.", nip: "197506151999031002", position: "Guru Kelas IV-A", category: "guru_kelas", subject: "Tematik Kelas IV", education: "S1 PGSD", bio: "Pembina kelompok belajar sains dan olimpiade matematika.", photo_url: "/images/school/classroom.jpg", sort_order: 3 },
    { id: "tch_4", full_name: "Muh. Fathurrohman, S.Pd.I", nip: "198506102010011012", position: "Guru PAI", category: "guru_mapel", subject: "Pendidikan Agama Islam", education: "S1 Pendidikan Agama Islam", bio: "Membimbing kegiatan keagamaan dan pembiasaan akhlak mulia.", photo_url: "/images/school/classroom.jpg", sort_order: 4 },
    { id: "tch_5", full_name: "Agus Setiawan", nip: null, position: "Kepala Tata Usaha", category: "tenaga_kependidikan", subject: "Administrasi Sekolah", education: "D3 Administrasi", bio: "Mengelola layanan administrasi dan persuratan sekolah.", photo_url: "/images/school/campus.jpg", sort_order: 5 },
  ];
  for (const t of teachers) {
    await db
      .prepare("INSERT OR IGNORE INTO teachers (id, full_name, nip, position, category, subject, education, bio, photo_url, is_active, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)")
      .bind(t.id, t.full_name, t.nip, t.position, t.category, t.subject, t.education, t.bio, t.photo_url, t.sort_order)
      .run();
  }

  // Seed facilities
  const facilities = [
    { id: "fac_1", name: "Ruang Kelas Nyaman", category: "Ruang Belajar", description: "18 ruang kelas berventilasi baik dilengkapi proyektor dan pojok baca.", capacity: "30 siswa/kelas", condition: "Baik", photo_url: "/images/school/classroom.jpg", sort_order: 1 },
    { id: "fac_2", name: "Perpustakaan & Pojok Literasi", category: "Literasi", description: "Koleksi buku cerita anak, referensi pelajaran, dan area baca interaktif.", capacity: "40 siswa", condition: "Baik", photo_url: "/images/school/classroom.jpg", sort_order: 2 },
    { id: "fac_3", name: "Lapangan Upacara & Olahraga", category: "Olahraga", description: "Lapangan serbaguna untuk upacara bendera, senam, dan olahraga prestasi.", capacity: "500 siswa", condition: "Baik", photo_url: "/images/school/campus.jpg", sort_order: 3 },
  ];
  for (const f of facilities) {
    await db
      .prepare("INSERT OR IGNORE INTO facilities (id, name, category, description, capacity, condition, photo_url, is_active, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)")
      .bind(f.id, f.name, f.category, f.description, f.capacity, f.condition, f.photo_url, f.sort_order)
      .run();
  }

  // Seed initial media records pointing to generated static assets
  const seedMedia = [
    { id: "med_campus", filename: "campus.jpg", original_name: "gedung-sd-cerah-nusantara.jpg", r2_key: "seed/campus.jpg", url: "/images/school/campus.jpg", mime_type: "image/jpeg", media_type: "image", size_bytes: 1034500, width: 1408, height: 768, alt_text: "Gedung Kampus SD Cerah Nusantara", caption: "Tampak depan gedung utama SD Cerah Nusantara" },
    { id: "med_classroom", filename: "classroom.jpg", original_name: "kegiatan-belajar-kelas.jpg", r2_key: "seed/classroom.jpg", url: "/images/school/classroom.jpg", mime_type: "image/jpeg", media_type: "image", size_bytes: 947344, width: 1280, height: 960, alt_text: "Suasana pembelajaran aktif di kelas", caption: "Kegiatan belajar kolaboratif siswa SD Cerah Nusantara" },
    { id: "med_achievement", filename: "achievement.jpg", original_name: "juara-olimpiade-siswa.jpg", r2_key: "seed/achievement.jpg", url: "/images/school/achievement.jpg", mime_type: "image/jpeg", media_type: "image", size_bytes: 973344, width: 1280, height: 960, alt_text: "Siswa berprestasi peraih piala olimpiade", caption: "Penyerahan piala dan sertifikat kejuaraan tingkat kabupaten" },
    { id: "med_principal", filename: "principal.jpg", original_name: "kepala-sekolah.jpg", r2_key: "seed/principal.jpg", url: "/images/school/principal.jpg", mime_type: "image/jpeg", media_type: "image", size_bytes: 815738, width: 1024, height: 1024, alt_text: "Kepala Sekolah SD Cerah Nusantara", caption: "Drs. Ahmad Sudirman, M.Pd." },
  ];
  for (const m of seedMedia) {
    await db
      .prepare("INSERT OR IGNORE INTO media (id, filename, original_name, r2_key, url, mime_type, media_type, size_bytes, width, height, alt_text, caption) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(m.id, m.filename, m.original_name, m.r2_key, m.url, m.mime_type, m.media_type, m.size_bytes, m.width, m.height, m.alt_text, m.caption)
      .run();
  }

  // Seed initial Gallery Album & Images
  await db
    .prepare("INSERT OR IGNORE INTO gallery_albums (id, title, slug, description, category, event_date, cover_image_url, is_published, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, 1, 1)")
    .bind("alb_kegiatan", "Kegiatan Belajar & Prestasi Sekolah", "kegiatan-belajar-dan-prestasi", "Dokumentasi kegiatan pembelajaran harian, suasana kampus, dan capaian siswa SD Cerah Nusantara.", "Kegiatan", "2026-11-15", "/images/school/campus.jpg")
    .run();

  const galleryItems = [
    { id: "gal_1", album_id: "alb_kegiatan", media_id: "med_campus", title: "Lingkungan Kampus SD Cerah Nusantara", description: "Halaman utama sekolah yang asri dan bersih.", image_url: "/images/school/campus.jpg", alt_text: "Gedung SD Cerah Nusantara", sort_order: 1 },
    { id: "gal_2", album_id: "alb_kegiatan", media_id: "med_classroom", title: "Pembelajaran Aktif di Kelas", description: "Siswa berdiskusi kelompok menggunakan buku dan perangkat digital.", image_url: "/images/school/classroom.jpg", alt_text: "Suasana kelas SD Cerah Nusantara", sort_order: 2 },
    { id: "gal_3", album_id: "alb_kegiatan", media_id: "med_achievement", title: "Juara Olimpiade Matematika & Sains", description: "Siswa menerima piala dan sertifikat penghargaan.", image_url: "/images/school/achievement.jpg", alt_text: "Siswa berprestasi SD Cerah Nusantara", sort_order: 3 },
  ];
  for (const g of galleryItems) {
    await db
      .prepare("INSERT OR IGNORE INTO gallery_images (id, album_id, media_id, title, description, image_url, alt_text, media_kind, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, 'photo', ?, 1)")
      .bind(g.id, g.album_id, g.media_id, g.title, g.description, g.image_url, g.alt_text, g.sort_order)
      .run();
  }

  // Seed initial Achievements
  const achievements = [
    { id: "ach_1", title: "Juara 1 Olimpiade Matematika Tingkat Kabupaten", recipient_name: "Tim Olimpiade Matematika SD Cerah Nusantara", category: "Akademik", scope: "siswa", level: "Kabupaten/Kota", competition_name: "OSN SD Tingkat Kabupaten", organizer: "Dinas Pendidikan Kabupaten", achieved_date: "2026-10-18", description: "Berhasil meraih peringkat pertama menyisihkan 48 sekolah dasar se-kabupaten.", image_url: "/images/school/achievement.jpg" },
    { id: "ach_2", title: "Sekolah Adiwiyata Berwawasan Lingkungan", recipient_name: "SD Cerah Nusantara", category: "Lainnya", scope: "sekolah", level: "Provinsi", competition_name: "Penghargaan Sekolah Adiwiyata", organizer: "Dinas Lingkungan Hidup Provinsi", achieved_date: "2026-09-05", description: "Pengakuan atas pengelolaan lingkungan sekolah bersih, hijau, dan bebas sampah plastik.", image_url: "/images/school/campus.jpg" },
  ];
  for (const a of achievements) {
    await db
      .prepare("INSERT OR IGNORE INTO achievements (id, title, recipient_name, category, scope, level, competition_name, organizer, achieved_date, description, image_url, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)")
      .bind(a.id, a.title, a.recipient_name, a.category, a.scope, a.level, a.competition_name, a.organizer, a.achieved_date, a.description, a.image_url)
      .run();
  }

  // Seed initial Articles
  const seedPosts = [
    {
      id: "post_1",
      title: "Siswa SD Cerah Nusantara Raih Juara 1 Olimpiade Matematika",
      slug: "juara-olimpiade-matematika",
      excerpt: "Tim olimpiade matematika SD Cerah Nusantara berhasil meraih juara pertama pada ajang kompetisi tingkat kabupaten.",
      content: "<p>Prestasi membanggakan kembali ditorehkan oleh peserta didik SD Cerah Nusantara pada ajang Olimpiade Sains Nasional (OSN) tingkat kabupaten. Setelah melalui proses pembinaan intensif selama tiga bulan, tim siswa berhasil meraih medali emas dan piala bergilir.</p><h2>Dukungan Guru & Orang Tua</h2><p>Kepala Sekolah menyampaikan apresiasi tinggi kepada guru pembina serta orang tua yang terus mendampingi semangat belajar anak-anak.</p>",
      featured_image: "/images/school/achievement.jpg",
      featured_image_alt: "Siswa SD Cerah Nusantara memegang piala juara olimpiade",
      category_id: "cat_prestasi",
      author_name: "Tim Redaksi Sekolah",
      status: "published",
      published_at: "2026-11-28T08:00:00.000Z",
    },
    {
      id: "post_2",
      title: "Pembelajaran Aktif Berbasis Literasi Digital di Kelas",
      slug: "pembelajaran-literasi-digital-di-kelas",
      excerpt: "Program kelas interaktif mendorong siswa berkolaborasi melalui buku bacaan dan perangkat pembelajaran digital.",
      content: "<p>Dalam rangka mendukung implementasi Kurikulum Merdeka, SD Cerah Nusantara mengintegrasikan kegiatan literasi cetak dan digital di setiap jenjang kelas.</p><h3>Manfaat Bagi Peserta Didik</h3><ul><li>Meningkatkan minat baca dan pemahaman teks</li><li>Melatih kemampuan kerja sama dalam kelompok</li><li>Menumbuhkan kebiasaan berpikir kritis sejak dini</li></ul>",
      featured_image: "/images/school/classroom.jpg",
      featured_image_alt: "Siswa belajar bersama di ruang kelas",
      category_id: "cat_akademik",
      author_name: "Tim Kurikulum",
      status: "published",
      published_at: "2026-11-20T08:00:00.000Z",
    },
    {
      id: "post_3",
      title: "Informasi Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027",
      slug: "informasi-ppdb-2026-2027",
      excerpt: "Jadwal resmi, persyaratan berkas, dan tata cara pendaftaran peserta didik baru SD Cerah Nusantara.",
      content: "<p>Pendaftaran Peserta Didik Baru (PPDB) SD Cerah Nusantara Tahun Ajaran 2026/2027 akan segera dibuka mulai tanggal 1 Januari hingga 31 Maret 2026. Seluruh proses pendaftaran tidak dipungut biaya.</p><blockquote>Pendidikan dasar yang hangat dan berkualitas adalah hak setiap anak bangsa.</blockquote>",
      featured_image: "/images/school/campus.jpg",
      featured_image_alt: "Gedung SD Cerah Nusantara",
      category_id: "cat_pengumuman",
      author_name: "Panitia PPDB",
      status: "published",
      published_at: "2026-12-01T08:00:00.000Z",
    },
  ];
  for (const p of seedPosts) {
    await db
      .prepare(`INSERT OR IGNORE INTO posts (
        id, title, slug, excerpt, content, featured_image, featured_image_alt,
        category_id, author_name, status, published_at, meta_title, meta_description
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .bind(
        p.id,
        p.title,
        p.slug,
        p.excerpt,
        p.content,
        p.featured_image,
        p.featured_image_alt,
        p.category_id,
        p.author_name,
        p.status,
        p.published_at,
        `${p.title} - SD Cerah Nusantara`,
        p.excerpt
      )
      .run();
  }

  // Log initial system event
  await db
    .prepare("INSERT OR IGNORE INTO activity_logs (id, user_name, action, module, target_title, details) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(generateId(), "Sistem", "init", "System", "Inisialisasi Database CMS", "Skema 20 tabel D1/SQLite berhasil diinisialisasi")
    .run();
}
