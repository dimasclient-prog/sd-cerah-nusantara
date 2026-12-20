import heroCampusImg from '@/assets/images/hero_campus_building_1797509711703.jpg';
import heroClassroomImg from '@/assets/images/hero_classroom_learning_1797509716085.jpg';
import newsOlympiadImg from '@/assets/images/news_science_olympiad_1797509713360.jpg';
import newsLibraryImg from '@/assets/images/news_library_literacy_1797509714628.jpg';
import galleryScoutsImg from '@/assets/images/gallery_scouts_activity_1797509714888.jpg';
import galleryArtsImg from '@/assets/images/gallery_arts_culture_1797509715472.jpg';

export const SCHOOL_IMAGES = {
  campus: heroCampusImg,
  classroom: heroClassroomImg,
  olympiad: newsOlympiadImg,
  library: newsLibraryImg,
  scouts: galleryScoutsImg,
  arts: galleryArtsImg,
};

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image_url: string;
  category: string;
  slug: string;
  author: string;
  is_published: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface MockUser {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  role_label: string;
  is_admin: boolean;
  created_at: string;
}

export interface SchoolSettings {
  schoolName: string;
  shortName: string;
  logoUrl: string;
  tagline: string;
  description: string;
  npsn: string;
  accreditation: string;
  email: string;
  phone: string;
  address: string;
  operatingHours: string;
  achievementsCount: string;
  ppdbOpen: boolean;
  ppdbAcademicYear: string;
  ppdbPeriod: string;
  ppdbQuota: string;
  ppdbMinAge: string;
  ppdbFeeLabel: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  tiktokUrl: string;
  whatsappUrl: string;
}

export interface StudentGradeStat {
  id: string;
  grade: string;
  rombel: number;
  maleCount: number;
  femaleCount: number;
}

export interface StaffRecord {
  id: string;
  name: string;
  position: string;
  group: 'kepala' | 'guru_kelas' | 'guru_mapel' | 'tendik';
  pendidikan: string;
  mapel?: string;
  nip?: string;
}

export interface FacilityItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  condition: 'Baik' | 'Cukup' | 'Perlu Perbaikan';
  description: string;
}

export interface CalendarEventItem {
  id: string;
  date: string;
  title: string;
  category: 'kegiatan' | 'ujian' | 'libur' | 'ppdb';
  semester: 'Ganjil' | 'Genap';
}

export interface ExtracurricularItem {
  id: string;
  name: string;
  schedule: string;
  location: string;
  coach: string;
  targetClass: string;
  description: string;
  imageUrl?: string;
}

export interface OtherActivityItem {
  id: string;
  title: string;
  category: string;
  schedule: string;
  coordinator: string;
  description: string;
  status: 'Aktif' | 'Terjadwal' | 'Selesai';
}

export interface PPDBSubmission {
  id: string;
  registrationNumber: string;
  studentName: string;
  birthDate: string;
  gender: 'Laki-laki' | 'Perempuan';
  parentName: string;
  phone: string;
  address: string;
  previousSchool: string;
  submittedAt: string;
  status: 'Menunggu Verifikasi' | 'Terverifikasi';
}

export interface ProgramDetailData {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  schedule: string;
  coordinator: string;
  image: string;
  highlights: string[];
  activities: { name: string; day: string; detail: string }[];
}

export interface MenuChildItem {
  id: string;
  label: string;
  path: string;
  isVisible: boolean;
}

export interface MenuItemConfig {
  id: string;
  label: string;
  path: string;
  isVisible: boolean;
  children: MenuChildItem[];
}

export interface SchoolPage {
  id: string;
  title: string;
  slug: string;
  path: string;
  description: string;
  content: string;
  useCustomContent?: boolean;
  is_published: boolean;
  is_system?: boolean;
  updated_at: string;
}

export interface HeroSlideItem {
  id: string;
  image: string;
  kicker: string;
  title: string;
  subtitle: string;
  primaryCtaLabel?: string;
  primaryCtaPath?: string;
  secondaryCtaLabel?: string;
  secondaryCtaPath?: string;
  isActive: boolean;
}

export interface HeroSliderConfig {
  autoplay: boolean;
  intervalSeconds: number;
  showArrows: boolean;
  showIndicators: boolean;
  slides: HeroSlideItem[];
}

export const INITIAL_MENU_ITEMS: MenuItemConfig[] = [
  {
    id: 'menu-profil',
    label: 'Profil',
    path: '/profil/tentang',
    isVisible: true,
    children: [
      { id: 'sub-tentang', label: 'Tentang Sekolah', path: '/profil/tentang', isVisible: true },
      { id: 'sub-visi-misi', label: 'Visi & Misi', path: '/profil/visi-misi', isVisible: true },
      { id: 'sub-struktur', label: 'Struktur Organisasi', path: '/profil/struktur', isVisible: true },
      { id: 'sub-guru', label: 'Guru & Staff', path: '/profil/guru-staff', isVisible: true },
      { id: 'sub-admin', label: 'Portal Admin (Demo)', path: '/auth', isVisible: true },
    ],
  },
  {
    id: 'menu-akademik',
    label: 'Akademik',
    path: '/akademik/kurikulum',
    isVisible: true,
    children: [
      { id: 'sub-kurikulum', label: 'Kurikulum', path: '/akademik/kurikulum', isVisible: true },
      { id: 'sub-kalender', label: 'Kalender Akademik', path: '/akademik/kalender', isVisible: true },
      { id: 'sub-jadwal', label: 'Jadwal Pelajaran', path: '/akademik/jadwal', isVisible: true },
    ],
  },
  {
    id: 'menu-berita',
    label: 'Berita',
    path: '/berita',
    isVisible: true,
    children: [],
  },
  {
    id: 'menu-galeri',
    label: 'Galeri',
    path: '/galeri',
    isVisible: true,
    children: [],
  },
  {
    id: 'menu-kontak',
    label: 'Kontak',
    path: '/kontak',
    isVisible: true,
    children: [],
  },
];

export const DEFAULT_SETTINGS: SchoolSettings = {
  schoolName: 'SD Cerah Nusantara',
  shortName: 'SD Cerah Nusantara',
  logoUrl: '',
  tagline: 'Mendidik dengan Hati, Membangun Generasi Unggul',
  description:
    'Sekolah Dasar Negeri terakreditasi A yang berkomitmen menghadirkan pembelajaran aktif, berkarakter, dan berwawasan lingkungan.',
  npsn: '20527184',
  accreditation: 'A (Unggul)',
  email: 'info@sdcerahnusantara.sch.id',
  phone: '(0324) 321-456',
  address: 'Jl. Pendidikan Nusantara No. 18, Kec. Pademawu, Kab. Pamekasan, Jawa Timur 69321',
  operatingHours: 'Senin – Sabtu, 07:00 – 14:00 WIB',
  achievementsCount: '54',
  ppdbOpen: true,
  ppdbAcademicYear: '2026/2027',
  ppdbPeriod: '1 Januari – 31 Maret 2026',
  ppdbQuota: '90 Siswa (3 Rombongan Belajar)',
  ppdbMinAge: '6 Tahun per Juli 2026',
  ppdbFeeLabel: 'GRATIS (Tanpa Biaya)',
  instagramUrl: 'https://instagram.com/sdcerahnusantara',
  facebookUrl: 'https://facebook.com/sdcerahnusantara',
  youtubeUrl: 'https://youtube.com/@sdcerahnusantara',
  tiktokUrl: 'https://tiktok.com/@sdcerahnusantara',
  whatsappUrl: 'https://wa.me/6281234567890',
};

export const INITIAL_STUDENT_STATS: StudentGradeStat[] = [
  { id: 'grade-1', grade: 'Kelas I', rombel: 3, maleCount: 41, femaleCount: 43 },
  { id: 'grade-2', grade: 'Kelas II', rombel: 3, maleCount: 38, femaleCount: 40 },
  { id: 'grade-3', grade: 'Kelas III', rombel: 3, maleCount: 36, femaleCount: 39 },
  { id: 'grade-4', grade: 'Kelas IV', rombel: 3, maleCount: 37, femaleCount: 35 },
  { id: 'grade-5', grade: 'Kelas V', rombel: 3, maleCount: 39, femaleCount: 36 },
  { id: 'grade-6', grade: 'Kelas VI', rombel: 3, maleCount: 35, femaleCount: 37 },
];

export const INITIAL_STAFF_MEMBERS: StaffRecord[] = [
  {
    id: 'stf-1',
    name: 'Drs. Ahmad Sudirman, M.Pd.',
    position: 'Kepala Sekolah',
    group: 'kepala',
    pendidikan: 'S2 Manajemen Pendidikan',
    nip: '196508151990031005',
  },
  { id: 'stf-2', name: 'Siti Rahayu, S.Pd.', position: 'Guru Kelas I-A', group: 'guru_kelas', pendidikan: 'S1 PGSD', nip: '197203201995032001' },
  { id: 'stf-3', name: 'Nurul Hidayah, S.Pd.', position: 'Guru Kelas I-B', group: 'guru_kelas', pendidikan: 'S1 PGSD', nip: '197812052003122001' },
  { id: 'stf-4', name: 'Budi Santoso, S.Pd.', position: 'Guru Kelas II-A', group: 'guru_kelas', pendidikan: 'S1 PGSD', nip: '197506151999031002' },
  { id: 'stf-5', name: 'Dewi Lestari, S.Pd.', position: 'Guru Kelas II-B', group: 'guru_kelas', pendidikan: 'S1 Pendidikan Dasar', nip: '197902142005022003' },
  { id: 'stf-6', name: 'Eko Prasetyo, S.Pd.', position: 'Guru Kelas III-A', group: 'guru_kelas', pendidikan: 'S1 PGSD', nip: '198001202006041001' },
  { id: 'stf-7', name: 'Rina Wati, S.Pd.', position: 'Guru Kelas III-B', group: 'guru_kelas', pendidikan: 'S1 PGSD' },
  { id: 'stf-8', name: 'Hendra Kurniawan, S.Pd.', position: 'Guru Kelas IV-A', group: 'guru_kelas', pendidikan: 'S1 PGSD', nip: '198203152007011002' },
  { id: 'stf-9', name: 'Maya Sari, S.Pd.', position: 'Guru Kelas IV-B', group: 'guru_kelas', pendidikan: 'S1 Pendidikan Dasar' },
  { id: 'stf-10', name: 'Agus Triyono, S.Pd.', position: 'Guru Kelas V-A', group: 'guru_kelas', pendidikan: 'S1 PGSD', nip: '197705102001121003' },
  { id: 'stf-11', name: 'Lilis Suryani, S.Pd.', position: 'Guru Kelas V-B', group: 'guru_kelas', pendidikan: 'S1 PGSD' },
  { id: 'stf-12', name: 'Wahyu Hidayat, S.Pd.', position: 'Guru Kelas VI-A', group: 'guru_kelas', pendidikan: 'S1 PGSD', nip: '197612202002121001' },
  { id: 'stf-13', name: 'Sri Mulyani, S.Pd.', position: 'Guru Kelas VI-B', group: 'guru_kelas', pendidikan: 'S1 PGSD' },
  { id: 'stf-14', name: 'Muh. Fathurrohman, S.Pd.I', position: 'Guru PAI', group: 'guru_mapel', mapel: 'Pendidikan Agama Islam', pendidikan: 'S1 Pendidikan Agama Islam', nip: '198506102010011012' },
  { id: 'stf-15', name: 'Rudi Hartono, S.Pd.', position: 'Guru PJOK', group: 'guru_mapel', mapel: 'Penjasorkes', pendidikan: 'S1 Pend. Jasmani & Kesehatan' },
  { id: 'stf-16', name: 'Ani Ratnasari, S.Pd.', position: 'Guru Seni Budaya', group: 'guru_mapel', mapel: 'Seni dan Budaya', pendidikan: 'S1 Pendidikan Seni' },
  { id: 'stf-17', name: 'Joko Purnomo, S.Pd.', position: 'Guru Bahasa Inggris', group: 'guru_mapel', mapel: 'Bahasa Inggris', pendidikan: 'S1 Pendidikan Bahasa Inggris' },
  { id: 'stf-18', name: 'Agus Setiawan', position: 'Kepala Tata Usaha', group: 'tendik', pendidikan: 'D3 Administrasi' },
  { id: 'stf-19', name: 'Yuni Astuti', position: 'Bendahara Sekolah', group: 'tendik', pendidikan: 'S1 Akuntansi' },
  { id: 'stf-20', name: 'Hendra Wijaya', position: 'Petugas Perpustakaan', group: 'tendik', pendidikan: 'D3 Ilmu Perpustakaan' },
  { id: 'stf-21', name: 'Slamet Riyadi', position: 'Petugas Kebersihan & Keamanan', group: 'tendik', pendidikan: 'SMA' },
];

export const INITIAL_FACILITIES: FacilityItem[] = [
  { id: 'fac-1', name: 'Ruang Kelas', quantity: 18, unit: 'Ruang', condition: 'Baik', description: 'Dilengkapi proyektor LCD, kipas angin, dan sudut baca kelas.' },
  { id: 'fac-2', name: 'Perpustakaan Nusantara', quantity: 1, unit: 'Gedung', condition: 'Baik', description: 'Lebih dari 2.400 koleksi buku cerita, sains, dan ensiklopedia anak.' },
  { id: 'fac-3', name: 'Laboratorium Komputer', quantity: 1, unit: 'Ruang', condition: 'Baik', description: '24 unit komputer belajar siswa dengan jaringan internet terfilter.' },
  { id: 'fac-4', name: 'Ruang UKS & Konseling', quantity: 1, unit: 'Ruang', condition: 'Baik', description: 'Fasilitas kesehatan dasar lengkap dengan 2 tempat tidur periksa.' },
  { id: 'fac-5', name: 'Lapangan Olahraga & Upacara', quantity: 1, unit: 'Area', condition: 'Baik', description: 'Lapangan serbaguna untuk upacara, basket mini, dan futsal.' },
  { id: 'fac-6', name: 'Musholla Al-Ikhlas', quantity: 1, unit: 'Bangunan', condition: 'Baik', description: 'Sarana ibadah berkapasitas 120 siswa dengan area wudhu terpisah.' },
  { id: 'fac-7', name: 'Kebun Organik Adiwiyata', quantity: 1, unit: 'Area', condition: 'Cukup', description: 'Area praktik berkebun, rumah kompos, dan taman apotek hidup.' },
];

export const INITIAL_CALENDAR_EVENTS: CalendarEventItem[] = [
  { id: 'cal-1', date: '13 Juli 2026', title: 'Hari Pertama Masuk Sekolah & MPLS TA 2026/2027', category: 'kegiatan', semester: 'Ganjil' },
  { id: 'cal-2', date: '17 Agustus 2026', title: 'Peringatan Hari Kemerdekaan RI (Libur Nasional)', category: 'libur', semester: 'Ganjil' },
  { id: 'cal-3', date: '21 – 25 September 2026', title: 'Penilaian Tengah Semester (PTS) Ganjil', category: 'ujian', semester: 'Ganjil' },
  { id: 'cal-4', date: '28 Oktober 2026', title: 'Peringatan Hari Sumpah Pemuda & Bulan Bahasa', category: 'kegiatan', semester: 'Ganjil' },
  { id: 'cal-5', date: '25 November 2026', title: 'Peringatan Hari Guru Nasional & Pentas Seni', category: 'kegiatan', semester: 'Ganjil' },
  { id: 'cal-6', date: '7 – 12 Desember 2026', title: 'Penilaian Akhir Semester (PAS) Ganjil', category: 'ujian', semester: 'Ganjil' },
  { id: 'cal-7', date: '19 Desember 2026', title: 'Pembagian Rapor Semester Ganjil', category: 'kegiatan', semester: 'Ganjil' },
  { id: 'cal-8', date: '21 Des 2026 – 2 Jan 2027', title: 'Libur Semester Ganjil', category: 'libur', semester: 'Ganjil' },
  { id: 'cal-9', date: '4 Januari 2027', title: 'Hari Pertama Masuk Semester Genap', category: 'kegiatan', semester: 'Genap' },
  { id: 'cal-10', date: '1 Jan – 31 Mar 2026', title: 'Pendaftaran PPDB Online & Luring Gelombang Awal', category: 'ppdb', semester: 'Genap' },
  { id: 'cal-11', date: '15 – 19 Maret 2027', title: 'Penilaian Tengah Semester (PTS) Genap', category: 'ujian', semester: 'Genap' },
  { id: 'cal-12', date: '2 Mei 2027', title: 'Peringatan Hari Pendidikan Nasional & Pengumuman PPDB', category: 'ppdb', semester: 'Genap' },
  { id: 'cal-13', date: '17 – 22 Mei 2027', title: 'Penilaian Sumatif Akhir Jenjang (Kelas VI)', category: 'ujian', semester: 'Genap' },
  { id: 'cal-14', date: '7 – 12 Juni 2027', title: 'Penilaian Akhir Tahun (PAT) Kelas I–V', category: 'ujian', semester: 'Genap' },
  { id: 'cal-15', date: '19 Juni 2027', title: 'Penerimaan Rapor & Kenaikan Kelas', category: 'kegiatan', semester: 'Genap' },
];

export const INITIAL_EXTRACURRICULARS: ExtracurricularItem[] = [
  {
    id: 'eks-1',
    name: 'Pramuka Siaga & Penggalang',
    schedule: 'Jumat, 13:30 – 15:00 WIB',
    location: 'Lapangan & Kebun Sekolah',
    coach: 'Budi Santoso, S.Pd.',
    targetClass: 'Kelas I – VI (Wajib)',
    description: 'Membentuk kemandirian, kedisiplinan, kerja sama tim, dan kepedulian alam melalui kegiatan kepanduan.',
    imageUrl: SCHOOL_IMAGES.scouts,
  },
  {
    id: 'eks-2',
    name: 'Seni Angklung & Tari Daerah',
    schedule: 'Rabu, 13:00 – 14:30 WIB',
    location: 'Sanggar Seni Budaya',
    coach: 'Ani Ratnasari, S.Pd.',
    targetClass: 'Kelas III – VI',
    description: 'Pelestarian musik bambu tradisional, tari kreasi Nusantara, serta persiapan tampil pada pentas budaya dan FLS2N.',
    imageUrl: SCHOOL_IMAGES.arts,
  },
  {
    id: 'eks-3',
    name: 'Futsal & Olahraga Prestasi',
    schedule: 'Sabtu, 08:00 – 10:00 WIB',
    location: 'Lapangan Olahraga',
    coach: 'Rudi Hartono, S.Pd.',
    targetClass: 'Kelas IV – VI',
    description: 'Pembinaan teknik dasar futsal, atletik, dan kebugaran jasmani menuju ajang O2SN tingkat kecamatan dan kabupaten.',
    imageUrl: SCHOOL_IMAGES.campus,
  },
  {
    id: 'eks-4',
    name: 'Klub Olimpiade MIPA',
    schedule: 'Selasa & Kamis, 13:00 – 14:15 WIB',
    location: 'Ruang Sains',
    coach: 'Hendra Kurniawan, S.Pd.',
    targetClass: 'Kelas IV – VI',
    description: 'Latihan pemecahan masalah matematika, logika, dan eksperimen IPA terapan untuk menghadapi OSN.',
    imageUrl: SCHOOL_IMAGES.olympiad,
  },
  {
    id: 'eks-5',
    name: 'Seni Batik & Kriya Anak',
    schedule: 'Sabtu, 09:30 – 11:00 WIB',
    location: 'Ruang Prakarya',
    coach: 'Dewi Lestari, S.Pd.',
    targetClass: 'Kelas III – VI',
    description: 'Mengenal motif batik lokal, teknik pewarnaan ikat, dan kerajinan ramah lingkungan dari bahan daur ulang.',
    imageUrl: SCHOOL_IMAGES.classroom,
  },
];

export const INITIAL_OTHER_ACTIVITIES: OtherActivityItem[] = [
  {
    id: 'act-1',
    title: 'Gerakan Literasi 15 Menit Pagi',
    category: 'Literasi',
    schedule: 'Senin – Kamis, 07:00 – 07:15 WIB',
    coordinator: 'Dewi Lestari, S.Pd.',
    description: 'Pembiasaan membaca buku non-pelajaran sebelum jam pertama di seluruh sudut baca kelas.',
    status: 'Aktif',
  },
  {
    id: 'act-2',
    title: 'Jumat Bersih & Bank Sampah Cilik',
    category: 'Adiwiyata',
    schedule: 'Setiap Jumat, 07:00 – 08:00 WIB',
    coordinator: 'Eko Prasetyo, S.Pd.',
    description: 'Kerja bakti merawat kebun organik sekolah serta pemilahan sampah daur ulang antar kelas.',
    status: 'Aktif',
  },
  {
    id: 'act-3',
    title: 'Pekan Kreativitas & Gelar Karya P5',
    category: 'Kurikulum Merdeka',
    schedule: 'Akhir Setiap Semester',
    coordinator: 'Siti Rahayu, S.Pd.',
    description: 'Pameran hasil proyek penguatan profil pelajar Pancasila yang melibatkan orang tua dan komite sekolah.',
    status: 'Terjadwal',
  },
  {
    id: 'act-4',
    title: 'Pesantren Kilat & Bakti Sosial Ramadhan',
    category: 'Keagamaan & Sosial',
    schedule: 'Bulan Ramadhan',
    coordinator: 'Muh. Fathurrohman, S.Pd.I',
    description: 'Pembinaan akhlak, tadarus bersama, dan penyaluran santunan kepada masyarakat sekitar sekolah.',
    status: 'Terjadwal',
  },
];

export const INITIAL_HERO_CONFIG: HeroSliderConfig = {
  autoplay: true,
  intervalSeconds: 6,
  showArrows: true,
  showIndicators: true,
  slides: [
    {
      id: 'slide-1',
      image: SCHOOL_IMAGES.campus,
      kicker: 'Terakreditasi A · Kurikulum Merdeka',
      title: 'Selamat Datang di SD Cerah Nusantara',
      subtitle:
        'Mendidik dengan hati, menumbuhkan karakter, dan menyiapkan generasi pembelajar sepanjang hayat.',
      primaryCtaLabel: 'Daftar PPDB 2026/2027',
      primaryCtaPath: '/ppdb',
      secondaryCtaLabel: 'Profil Sekolah',
      secondaryCtaPath: '/profil/tentang',
      isActive: true,
    },
    {
      id: 'slide-2',
      image: SCHOOL_IMAGES.classroom,
      kicker: 'Lingkungan Belajar Modern',
      title: 'Pembelajaran Aktif & Menyenangkan',
      subtitle:
        'Ruang kelas terang dengan fasilitas interaktif untuk mendorong rasa ingin tahu setiap siswa.',
      primaryCtaLabel: 'Daftar PPDB 2026/2027',
      primaryCtaPath: '/ppdb',
      secondaryCtaLabel: 'Kurikulum Sekolah',
      secondaryCtaPath: '/akademik/kurikulum',
      isActive: true,
    },
    {
      id: 'slide-3',
      image: SCHOOL_IMAGES.library,
      kicker: 'Gerakan Literasi Sekolah',
      title: 'Menumbuhkan Budaya Baca Sejak Dini',
      subtitle:
        'Perpustakaan ramah anak dengan ribuan koleksi buku cerita, sains, dan ensiklopedia.',
      primaryCtaLabel: 'Jelajahi Galeri',
      primaryCtaPath: '/galeri',
      secondaryCtaLabel: 'Berita Sekolah',
      secondaryCtaPath: '/berita',
      isActive: true,
    },
  ],
};

export const HERO_SLIDES = INITIAL_HERO_CONFIG.slides;

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Siswa SD Cerah Nusantara Raih Juara 1 Olimpiade Matematika Tingkat Kabupaten',
    excerpt:
      'Tim olimpiade kelas V berhasil membawa pulang medali emas pada ajang Olimpiade Sains & Matematika SD tingkat kabupaten.',
    content:
      'Kabar membanggakan datang dari tim Olimpiade Matematika SD Cerah Nusantara. Dalam kompetisi tahunan yang diikuti oleh 48 sekolah dasar se-kabupaten pada Sabtu lalu, Ananda Raka Pratama (Kelas V-A) berhasil meraih Juara 1 kategori pemecahan masalah logika.\n\nPersiapan lomba dilakukan selama tiga bulan melalui program pembinaan intensif setiap Selasa dan Kamis sepulang sekolah bersama Ibu Siti Rahayu, S.Pd. Pendekatan belajar berbasis alat peraga geometri dan diskusi kelompok membantu siswa memahami konsep bilangan secara mendalam.\n\nKepala Sekolah, Drs. Ahmad Sudirman, M.Pd., menyampaikan apresiasi kepada seluruh guru pembimbing dan orang tua yang terus mendukung potensi akademik maupun karakter siswa.',
    image_url: SCHOOL_IMAGES.olympiad,
    category: 'Prestasi',
    slug: 'juara-olimpiade-matematika',
    author: 'Tim Redaksi Sekolah',
    is_published: true,
    published_at: '2026-11-28T08:00:00Z',
    created_at: '2026-11-28T08:00:00Z',
    updated_at: '2026-11-28T08:00:00Z',
  },
  {
    id: 'news-2',
    title: 'Peluncuran Sudut Baca & Gerakan Literasi 15 Menit Sebelum Pelajaran',
    excerpt:
      'Setiap pagi seluruh kelas memulai kegiatan dengan membaca buku pilihan di perpustakaan dan sudut baca kelas.',
    content:
      'Dalam rangka memperkuat kemampuan literasi dan minat baca siswa, SD Cerah Nusantara meresmikan pembaruan Perpustakaan Nusantara serta sudut baca di setiap ruang kelas.\n\nProgram 15 Menit Membaca dilaksanakan setiap Senin hingga Kamis pukul 07:00 WIB sebelum jam pelajaran pertama dimulai. Siswa bebas memilih buku cerita rakyat Nusantara, sains populer, maupun buku bergambar.\n\nSelain itu, setiap hari Jumat siswa diajak menceritakan kembali isi buku yang telah dibaca di hadapan teman sekelas untuk melatih kepercayaan diri dan keterampilan berkomunikasi.',
    image_url: SCHOOL_IMAGES.library,
    category: 'Akademik',
    slug: 'gerakan-gemar-membaca',
    author: 'Koordinator Literasi',
    is_published: true,
    published_at: '2026-11-22T09:00:00Z',
    created_at: '2026-11-22T09:00:00Z',
    updated_at: '2026-11-22T09:00:00Z',
  },
  {
    id: 'news-3',
    title: 'Pramuka Siaga & Kebun Organik: Belajar Kemandirian di Alam Terbuka',
    excerpt:
      'Siswa kelas IV dan V menanam sayuran organik di kebun sekolah sebagai bagian dari projek penguatan profil pelajar.',
    content:
      'Melalui kegiatan Pramuka Siaga dan Penggalang Ramu, siswa SD Cerah Nusantara belajar merawat kebun organik sekolah. Anak-anak secara berkelompok menanam sawi, bayam, dan tanaman toga menggunakan kompos hasil olahan daun kering sekolah.\n\nKegiatan ini melatih kerja sama tim, tanggung jawab harian, serta kepedulian terhadap lingkungan hidup sesuai program Sekolah Adiwiyata.\n\nHasil panen kebun organik nantinya dimanfaatkan untuk kegiatan bazar sehat sekolah yang melibatkan komite dan orang tua murid.',
    image_url: SCHOOL_IMAGES.scouts,
    category: 'Kegiatan',
    slug: 'pramuka-kebun-organik',
    author: 'Pembina Pramuka',
    is_published: true,
    published_at: '2026-11-18T10:00:00Z',
    created_at: '2026-11-18T10:00:00Z',
    updated_at: '2026-11-18T10:00:00Z',
  },
  {
    id: 'news-4',
    title: 'Pentas Seni Angklung & Batik Nusantara Meriahkan Peringatan Hari Guru',
    excerpt:
      'Siswa menampilkan ansambel angklung dan pameran karya batik cap dalam rangkaian peringatan Hari Guru Nasional.',
    content:
      'Suasana hangat dan penuh syukur mewarnai halaman SD Cerah Nusantara saat peringatan Hari Guru Nasional. Siswa kelas III hingga VI membawakan lagu-lagu daerah menggunakan ansambel angklung bambu.\n\nDi ruang seni budaya, pameran karya batik ikat dan lukisan siswa dipajang untuk dinikmati oleh guru dan wali murid. Acara ditutup dengan pembacaan puisi terima kasih untuk para pendidik.',
    image_url: SCHOOL_IMAGES.arts,
    category: 'Kegiatan',
    slug: 'pentas-seni-hari-guru',
    author: 'Humas Sekolah',
    is_published: true,
    published_at: '2026-11-12T08:30:00Z',
    created_at: '2026-11-12T08:30:00Z',
    updated_at: '2026-11-12T08:30:00Z',
  },
  {
    id: 'news-5',
    title: 'Pengumuman Jadwal Penilaian Akhir Semester Ganjil Tahun Ajaran 2026/2027',
    excerpt:
      'Informasi resmi jadwal pelaksanaan Penilaian Akhir Semester (PAS) Ganjil bagi siswa kelas I hingga VI.',
    content:
      'Diberitahukan kepada seluruh orang tua/wali murid bahwa Penilaian Akhir Semester (PAS) Ganjil Tahun Ajaran 2026/2027 akan dilaksanakan mulai tanggal 7 hingga 12 Desember 2026.\n\nSiswa diharapkan hadir pukul 07:00 WIB dengan seragam sesuai jadwal harian dan membawa perlengkapan alat tulis lengkap. Kartu peserta ujian dibagikan melalui wali kelas masing-masing.\n\nMohon dukungan orang tua untuk mendampingi anak-anak belajar dan menjaga pola istirahat yang cukup di rumah.',
    image_url: SCHOOL_IMAGES.classroom,
    category: 'Pengumuman',
    slug: 'jadwal-pas-ganjil',
    author: 'Bidang Kurikulum',
    is_published: true,
    published_at: '2026-11-08T07:30:00Z',
    created_at: '2026-11-08T07:30:00Z',
    updated_at: '2026-11-08T07:30:00Z',
  },
  {
    id: 'news-6',
    title: 'Penerimaan Peserta Didik Baru (PPDB) Gelombang Awal Segera Dibuka',
    excerpt:
      'Calon orang tua siswa dapat menyiapkan berkas pendaftaran PPDB Tahun Ajaran 2026/2027 secara daring maupun luring.',
    content:
      'SD Cerah Nusantara membuka pendaftaran Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027 dengan kuota 90 siswa yang terbagi dalam 3 rombongan belajar kelas I.\n\nPendaftaran dibuka gratis tanpa dipungut biaya melalui formulir daring di halaman PPDB website ini maupun loket pelayanan tata usaha sekolah setiap hari kerja pukul 08:00 – 13:00 WIB.\n\nInformasi lengkap mengenai syarat usia, dokumen pendukung, dan alur verifikasi dapat dilihat langsung pada menu PPDB.',
    image_url: SCHOOL_IMAGES.campus,
    category: 'Informasi',
    slug: 'pembukaan-ppdb-2026',
    author: 'Panitia PPDB',
    is_published: true,
    published_at: '2026-11-02T08:00:00Z',
    created_at: '2026-11-02T08:00:00Z',
    updated_at: '2026-11-02T08:00:00Z',
  },
  {
    id: 'adv-1',
    title: 'Kolaborasi Perpustakaan Digital Bersama Penerbit Nusantara Edukasi',
    excerpt:
      'Program kemitraan penyediaan 500 judul buku bacaan interaktif dan sudut literasi digital ramah anak bagi siswa kelas I–VI.',
    content:
      '<p><strong>Advertorial Kemitraan —</strong> Melalui kerja sama strategis dengan Penerbit Nusantara Edukasi, SD Cerah Nusantara kini menghadirkan akses koleksi bacaan anak terkurasi untuk mendukung Gerakan Literasi Sekolah.</p><p>Sebanyak 500 judul buku cerita bergambar, ensiklopedia sains dasar, dan modul latihan numerasi tersedia di ruang perpustakaan serta tablet belajar kelas.</p><ul><li>Akses bacaan gratis tanpa biaya tambahan bagi seluruh siswa.</li><li>Pendampingan pelatihan membaca nyaring untuk wali kelas I–III.</li><li>Evaluasi minat baca berkala setiap akhir semester.</li></ul>',
    image_url: SCHOOL_IMAGES.library,
    category: 'Advertorial',
    slug: 'kolaborasi-perpustakaan-digital-nusantara-edukasi',
    author: 'Mitra Pendidikan Nusantara',
    is_published: true,
    published_at: '2026-11-26T09:00:00Z',
    created_at: '2026-11-26T09:00:00Z',
    updated_at: '2026-11-26T09:00:00Z',
  },
  {
    id: 'adv-2',
    title: 'Program Kantin Sehat & Gizi Seimbang Didukung Koperasi Pangan Lokal',
    excerpt:
      'Edukasi sarapan bergizi dan penyediaan menu sehat bebas pengawet buatan di lingkungan sekolah.',
    content:
      '<p><strong>Advertorial Mitra Sehat —</strong> Koperasi Pangan Lokal Pamekasan berkolaborasi dengan komite sekolah menghadirkan standar menu sehat harian di kantin sekolah dasar.</p><p>Program ini mencakup pelatihan higienitas pengelola kantin, pengenalan jajanan tradisional bergizi, serta kampanye membawa bekal sehat bagi peserta didik.</p><p>Orang tua dapat memantau daftar menu mingguan yang telah ditinjau bersama tim UKS sekolah.</p>',
    image_url: SCHOOL_IMAGES.scouts,
    category: 'Advertorial',
    slug: 'program-kantin-sehat-gizi-seimbang',
    author: 'Tim Kemitraan & UKS',
    is_published: true,
    published_at: '2026-11-18T08:30:00Z',
    created_at: '2026-11-18T08:30:00Z',
    updated_at: '2026-11-18T08:30:00Z',
  },
  {
    id: 'adv-3',
    title: 'Gerakan Menabung Sejak Dini Bersama Program Edukasi Finansial Pelajar',
    excerpt:
      'Mengajarkan siswa kelas III–VI kebiasaan menyisihkan uang saku secara teratur dengan buku tabungan pelajar.',
    content:
      '<p><strong>Advertorial Edukasi —</strong> Melalui kegiatan Simpanan Pelajar Cerdas, siswa diajak mengenal nilai uang, membedakan kebutuhan dan keinginan, serta membangun disiplin menabung setiap pekan.</p><p>Kegiatan dikemas dengan permainan peran belanja sehat dan buku catatan keuangan sederhana yang mudah dipahami siswa sekolah dasar.</p>',
    image_url: SCHOOL_IMAGES.classroom,
    category: 'Advertorial',
    slug: 'gerakan-menabung-sejak-dini-pelajar',
    author: 'Mitra Edukasi Finansial',
    is_published: true,
    published_at: '2026-11-10T08:00:00Z',
    created_at: '2026-11-10T08:00:00Z',
    updated_at: '2026-11-10T08:00:00Z',
  },
];

export const INITIAL_GALLERY: GalleryImage[] = [
  {
    id: 'gal-1',
    title: 'Suasana Halaman Utama Kampus',
    description: 'Lingkungan sekolah yang hijau, teduh, dan ramah anak di pagi hari.',
    image_url: SCHOOL_IMAGES.campus,
    category: 'Kampus',
    is_published: true,
    created_at: '2026-11-25T08:00:00Z',
    updated_at: '2026-11-25T08:00:00Z',
  },
  {
    id: 'gal-2',
    title: 'Pembelajaran Interaktif di Kelas',
    description: 'Siswa mengikuti pelajaran ekosistem bersama wali kelas di ruang kelas modern.',
    image_url: SCHOOL_IMAGES.classroom,
    category: 'Kelas',
    is_published: true,
    created_at: '2026-11-22T08:00:00Z',
    updated_at: '2026-11-22T08:00:00Z',
  },
  {
    id: 'gal-3',
    title: 'Klub Olimpiade Matematika',
    description: 'Latihan pemecahan masalah geometri menggunakan balok peraga.',
    image_url: SCHOOL_IMAGES.olympiad,
    category: 'Prestasi',
    is_published: true,
    created_at: '2026-11-20T08:00:00Z',
    updated_at: '2026-11-20T08:00:00Z',
  },
  {
    id: 'gal-4',
    title: 'Sudut Baca Perpustakaan Nusantara',
    description: 'Kegiatan membaca santai siswa saat jam literasi pagi.',
    image_url: SCHOOL_IMAGES.library,
    category: 'Kelas',
    is_published: true,
    created_at: '2026-11-18T08:00:00Z',
    updated_at: '2026-11-18T08:00:00Z',
  },
  {
    id: 'gal-5',
    title: 'Kebun Organik Pramuka Siaga',
    description: 'Siswa merawat tanaman sayuran di taman edukasi sekolah.',
    image_url: SCHOOL_IMAGES.scouts,
    category: 'Ekstrakurikuler',
    is_published: true,
    created_at: '2026-11-15T08:00:00Z',
    updated_at: '2026-11-15T08:00:00Z',
  },
  {
    id: 'gal-6',
    title: 'Latihan Angklung & Seni Batik',
    description: 'Ekstrakurikuler seni musik tradisional dan membatik siswa kelas IV–VI.',
    image_url: SCHOOL_IMAGES.arts,
    category: 'Seni Budaya',
    is_published: true,
    created_at: '2026-11-10T08:00:00Z',
    updated_at: '2026-11-10T08:00:00Z',
  },
];

export const INITIAL_USERS: MockUser[] = [
  {
    id: 'usr-1',
    user_id: 'uid-admin-001',
    full_name: 'Drs. Ahmad Sudirman, M.Pd.',
    email: 'kepsek@sdcerahnusantara.sch.id',
    role_label: 'Kepala Sekolah',
    is_admin: true,
    created_at: '2026-01-10T08:00:00Z',
  },
  {
    id: 'usr-2',
    user_id: 'uid-admin-002',
    full_name: 'Siti Rahayu, S.Pd.',
    email: 'kurikulum@sdcerahnusantara.sch.id',
    role_label: 'Waka Kurikulum',
    is_admin: true,
    created_at: '2026-02-14T08:00:00Z',
  },
  {
    id: 'usr-3',
    user_id: 'uid-staff-003',
    full_name: 'Agus Setiawan',
    email: 'tu@sdcerahnusantara.sch.id',
    role_label: 'Kepala Tata Usaha',
    is_admin: false,
    created_at: '2026-03-01T08:00:00Z',
  },
  {
    id: 'usr-4',
    user_id: 'uid-guru-004',
    full_name: 'Dewi Lestari, S.Pd.',
    email: 'dewi.lestari@sdcerahnusantara.sch.id',
    role_label: 'Koordinator Literasi',
    is_admin: false,
    created_at: '2026-04-05T08:00:00Z',
  },
];

export const PROGRAM_DETAILS: Record<string, ProgramDetailData> = {
  ekstrakurikuler: {
    slug: 'ekstrakurikuler',
    title: 'Ekstrakurikuler Sekolah',
    subtitle: 'Wadah pengembangan bakat, kemandirian, dan karakter siswa di luar jam pelajaran.',
    description:
      'SD Cerah Nusantara menyelenggarakan berbagai kegiatan ekstrakurikuler wajib dan pilihan untuk menyalurkan minat siswa di bidang kepanduan, seni budaya, olahraga, hingga klub sains.',
    schedule: 'Setiap Rabu, Jumat, & Sabtu pukul 13:00 – 15:00 WIB',
    coordinator: 'Budi Santoso, S.Pd. (Waka Kesiswaan)',
    image: SCHOOL_IMAGES.arts,
    highlights: [
      'Pramuka Siaga & Penggalang sebagai ekstrakurikuler wajib karakter',
      'Ansambel Angklung, Tari Tradisional, dan Seni Batik Nusantara',
      'Klub Futsal, Atletik, dan Senam Kebugaran Pelajar',
      'Klub Matematika & Eksperimen Sains Terapan',
    ],
    activities: [
      { name: 'Pramuka Siaga & Penggalang', day: 'Jumat, 13:30 – 15:00', detail: 'Kelas I – VI · Lapangan & Kebun Sekolah' },
      { name: 'Seni Angklung & Tari Daerah', day: 'Rabu, 13:00 – 14:30', detail: 'Kelas III – VI · Sanggar Seni Budaya' },
      { name: 'Futsal & Olahraga Prestasi', day: 'Sabtu, 08:00 – 10:00', detail: 'Kelas IV – VI · Lapangan Olahraga' },
      { name: 'Klub Olimpiade MIPA', day: 'Selasa & Kamis, 13:00 – 14:15', detail: 'Kelas IV – VI · Ruang Sains' },
    ],
  },
  literasi: {
    slug: 'literasi',
    title: 'Program Literasi Sekolah',
    subtitle: 'Membangun kebiasaan membaca, berpikir kritis, dan bercerita sejak kelas awal.',
    description:
      'Melalui Gerakan Literasi Sekolah (GLS), setiap siswa diajak menikmati 15 menit membaca buku non-pelajaran setiap pagi, merangkum cerita dalam jurnal baca, dan mengunjungi Perpustakaan Nusantara.',
    schedule: 'Senin – Kamis pukul 07:00 – 07:15 WIB & Kunjungan Kelas Terjadwal',
    coordinator: 'Dewi Lestari, S.Pd. & Hendra Wijaya',
    image: SCHOOL_IMAGES.library,
    highlights: [
      'Lebih dari 2.400 koleksi buku fiksi anak, ensiklopedia, dan komik edukatif',
      'Sudut baca tematik di seluruh 18 ruang kelas',
      'Program Duta Baca Bulanan dan festival mendongeng tiap semester',
      'Pelatihan menulis cerita pendek dan majalah dinding siswa',
    ],
    activities: [
      { name: '15 Menit Membaca Pagi', day: 'Senin – Kamis, 07:00', detail: 'Seluruh kelas I – VI sebelum jam pertama' },
      { name: 'Jumat Bercerita (Storytelling)', day: 'Jumat, 07:15 – 07:45', detail: 'Presentasi buku pilihan di halaman/kelas' },
      { name: 'Pekan Buku & Majalah Dinding', day: 'Akhir Semester', detail: 'Pameran resensi dan karya tulis siswa' },
    ],
  },
  adiwiyata: {
    slug: 'adiwiyata',
    title: 'Sekolah Adiwiyata & Kebun Organik',
    subtitle: 'Menumbuhkan kesadaran ekologis dan kebiasaan hidup bersih ramah lingkungan.',
    description:
      'Program Adiwiyata mengajak warga sekolah mengelola sampah secara terpilah, menghemat air dan energi, serta merawat kebun organik sekolah bersama seluruh kelas.',
    schedule: 'Pembiasaan Harian & Jumat Bersih Pukul 07:00 – 08:00 WIB',
    coordinator: 'Eko Prasetyo, S.Pd.',
    image: SCHOOL_IMAGES.scouts,
    highlights: [
      'Pemilahan sampah organik dan anorganik di setiap koridor kelas',
      'Rumah kompos mandiri untuk memupuk kebun sayuran sekolah',
      'Kebijakan membawa botol minum & wadah bekal guna ulang',
      'Pokja Apotek Hidup dan penghijauan halaman sekolah',
    ],
    activities: [
      { name: 'Jumat Bersih & Rawat Kebun', day: 'Jumat, 07:00 – 08:00', detail: 'Kerja bakti dan penyiraman tanaman tiap kelas' },
      { name: 'Bank Sampah Cilik', day: 'Rabu, 10:00 – 10:30', detail: 'Penyetoran botol & kertas daur ulang kelas' },
      { name: 'Panen Sayur Organik', day: 'Tiap 6 Minggu', detail: 'Panen bersama siswa dan komite sekolah' },
    ],
  },
  prestasi: {
    slug: 'prestasi',
    title: 'Prestasi & Pembinaan Bakat',
    subtitle: 'Rekam jejak pencapaian siswa di bidang akademik, seni, dan olahraga.',
    description:
      'Pembinaan berkelanjutan yang terintegrasi dengan pembelajaran harian menghasilkan prestasi membanggakan di tingkat kecamatan, kabupaten, hingga provinsi.',
    schedule: 'Pembinaan Intensif Menjelang Ajang OSN, FLS2N, & O2SN',
    coordinator: 'Siti Rahayu, S.Pd. (Waka Kurikulum)',
    image: SCHOOL_IMAGES.olympiad,
    highlights: [
      'Juara 1 Olimpiade Matematika Tingkat Kabupaten 2026',
      'Juara 2 Festival Lomba Seni Siswa Nasional (FLS2N) Tari Daerah',
      'Juara 1 Lomba Cerdas Cermat Tingkat Kecamatan 2 Tahun Berturut-turut',
      'Penghargaan Sekolah Ramah Anak & Adiwiyata Tingkat Kabupaten',
    ],
    activities: [
      { name: 'Pembinaan OSN Matematika & IPA', day: 'Selasa & Kamis', detail: 'Bimbingan soal penalaran dan praktik sains' },
      { name: 'Latihan FLS2N Seni & Sastra', day: 'Rabu', detail: 'Tari kreasi, menyanyi solo, dan gambar bercerita' },
      { name: 'Persiapan O2SN Atletik & Renang', day: 'Sabtu Pagi', detail: 'Latihan teknik dan kebugaran bersama guru PJOK' },
    ],
  },
};

export const INITIAL_PAGES: SchoolPage[] = [
  {
    id: 'page-beranda',
    title: 'Beranda',
    slug: 'beranda',
    path: '/',
    description: 'Halaman utama website sekolah',
    content: '',
    useCustomContent: false,
    is_published: true,
    is_system: true,
    updated_at: '2026-11-28T08:00:00Z',
  },
  {
    id: 'page-tentang',
    title: 'Tentang Sekolah',
    slug: 'tentang',
    path: '/profil/tentang',
    description: 'Mengenal lebih dekat profil, sejarah, dan fasilitas SD Cerah Nusantara',
    content: '',
    useCustomContent: false,
    is_published: true,
    is_system: true,
    updated_at: '2026-11-28T08:00:00Z',
  },
  {
    id: 'page-visi-misi',
    title: 'Visi & Misi',
    slug: 'visi-misi',
    path: '/profil/visi-misi',
    description: 'Arah, nilai utama, dan tujuan pendidikan SD Cerah Nusantara',
    content: '',
    useCustomContent: false,
    is_published: true,
    is_system: true,
    updated_at: '2026-11-28T08:00:00Z',
  },
  {
    id: 'page-struktur',
    title: 'Struktur Organisasi',
    slug: 'struktur',
    path: '/profil/struktur',
    description: 'Bagan kepemimpinan dan tata kelola sekolah',
    content: '',
    useCustomContent: false,
    is_published: true,
    is_system: true,
    updated_at: '2026-11-28T08:00:00Z',
  },
  {
    id: 'page-guru-staff',
    title: 'Guru & Staff',
    slug: 'guru-staff',
    path: '/profil/guru-staff',
    description: 'Direktori guru kelas, guru mata pelajaran, dan tenaga kependidikan',
    content: '',
    useCustomContent: false,
    is_published: true,
    is_system: true,
    updated_at: '2026-11-28T08:00:00Z',
  },
  {
    id: 'page-kurikulum',
    title: 'Kurikulum Sekolah',
    slug: 'kurikulum',
    path: '/akademik/kurikulum',
    description: 'Implementasi Kurikulum Merdeka, struktur jam belajar, dan program unggulan',
    content: '',
    useCustomContent: false,
    is_published: true,
    is_system: true,
    updated_at: '2026-11-28T08:00:00Z',
  },
  {
    id: 'page-kalender',
    title: 'Kalender Akademik',
    slug: 'kalender',
    path: '/akademik/kalender',
    description: 'Agenda kegiatan resmi sekolah, jadwal ujian, dan hari libur akademik',
    content: '',
    useCustomContent: false,
    is_published: true,
    is_system: true,
    updated_at: '2026-11-28T08:00:00Z',
  },
  {
    id: 'page-jadwal',
    title: 'Jadwal Pelajaran',
    slug: 'jadwal',
    path: '/akademik/jadwal',
    description: 'Jadwal kegiatan belajar mengajar mingguan per jenjang kelas',
    content: '',
    useCustomContent: false,
    is_published: true,
    is_system: true,
    updated_at: '2026-11-28T08:00:00Z',
  },
  {
    id: 'page-ppdb',
    title: 'Penerimaan Peserta Didik Baru',
    slug: 'ppdb',
    path: '/ppdb',
    description: 'Informasi persyaratan, jadwal, dan formulir pendaftaran siswa baru',
    content: '',
    useCustomContent: false,
    is_published: true,
    is_system: true,
    updated_at: '2026-11-28T08:00:00Z',
  },
  {
    id: 'page-berita',
    title: 'Berita & Pengumuman',
    slug: 'berita',
    path: '/berita',
    description: 'Kabar kegiatan, prestasi siswa, dan pengumuman resmi sekolah',
    content: '',
    useCustomContent: false,
    is_published: true,
    is_system: true,
    updated_at: '2026-11-28T08:00:00Z',
  },
  {
    id: 'page-advertorial',
    title: 'Berita Advertorial',
    slug: 'advertorial',
    path: '/advertorial',
    description: 'Publikasi khusus program kemitraan, liputan mitra pendidikan, dan berita bersponsor',
    content: '',
    useCustomContent: false,
    is_published: true,
    is_system: true,
    updated_at: '2026-11-28T08:00:00Z',
  },
  {
    id: 'page-galeri',
    title: 'Galeri Sekolah',
    slug: 'galeri',
    path: '/galeri',
    description: 'Dokumentasi foto aktivitas belajar, lomba, dan ekstrakurikuler',
    content: '',
    useCustomContent: false,
    is_published: true,
    is_system: true,
    updated_at: '2026-11-28T08:00:00Z',
  },
  {
    id: 'page-kontak',
    title: 'Hubungi Kami',
    slug: 'kontak',
    path: '/kontak',
    description: 'Informasi alamat, jam layanan, media sosial resmi, dan formulir pesan',
    content: '',
    useCustomContent: false,
    is_published: true,
    is_system: true,
    updated_at: '2026-11-28T08:00:00Z',
  },
  {
    id: 'page-tata-tertib',
    title: 'Tata Tertib & Budaya Sekolah',
    slug: 'tata-tertib-siswa',
    path: '/halaman/tata-tertib-siswa',
    description: 'Pedoman kedisiplinan, seragam, dan pembiasaan karakter harian peserta didik',
    content:
      '<h2>Pedoman Kedisiplinan Siswa</h2><p>Seluruh peserta didik SD Cerah Nusantara diharapkan membiasakan budaya tertib, jujur, ramah, dan peduli lingkungan selama berada di lingkungan sekolah.</p><h3>Jam Kehadiran &amp; Seragam</h3><ul><li><strong>Senin – Selasa:</strong> Seragam Merah Putih lengkap dengan topi dan dasi saat upacara.</li><li><strong>Rabu – Kamis:</strong> Seragam Batik khas sekolah dengan sepatu hitam bertali.</li><li><strong>Jumat:</strong> Seragam Pramuka Siaga/Penggalang atau busana muslim sesuai jadwal.</li><li><strong>Sabtu:</strong> Seragam olahraga untuk senam pagi dan kegiatan ekstrakurikuler.</li></ul><h3>Pembiasaan Positif</h3><ol><li>Hadir paling lambat pukul 06:55 WIB sebelum kegiatan literasi pagi dimulai.</li><li>Membawa botol minum guna ulang dan menjaga kebersihan ruang kelas masing-masing.</li><li>Menghormati guru, tenaga kependidikan, serta saling menyayangi antarteman.</li></ol>',
    useCustomContent: true,
    is_published: true,
    is_system: false,
    updated_at: '2026-11-25T08:00:00Z',
  },
  {
    id: 'page-beasiswa-draft',
    title: 'Program Beasiswa Prestasi & KIP',
    slug: 'program-beasiswa-prestasi',
    path: '/halaman/program-beasiswa-prestasi',
    description: 'Rancangan panduan pengajuan bantuan pendidikan dan apresiasi prestasi siswa',
    content:
      '<h2>Informasi Awal Program Beasiswa</h2><p>Halaman ini masih dalam tahap penyusunan oleh tim kesiswaan dan komite sekolah sebelum diterbitkan secara resmi untuk Tahun Ajaran 2026/2027.</p>',
    useCustomContent: true,
    is_published: false,
    is_system: false,
    updated_at: '2026-11-29T09:00:00Z',
  },
];

