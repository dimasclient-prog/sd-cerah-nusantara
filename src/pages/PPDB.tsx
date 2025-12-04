import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  CalendarDays, 
  FileText, 
  CheckCircle2, 
  Download, 
  ClipboardList,
  Users,
  Clock,
  AlertCircle
} from "lucide-react";

const requirements = [
  "Fotokopi Akta Kelahiran (2 lembar)",
  "Fotokopi Kartu Keluarga (2 lembar)",
  "Fotokopi KTP Orang Tua/Wali (2 lembar)",
  "Pas foto 3x4 berwarna (4 lembar)",
  "Surat Keterangan Sehat dari Dokter",
  "Ijazah TK/PAUD (jika ada)",
];

const timeline = [
  {
    date: "1 Januari - 31 Maret 2025",
    title: "Pendaftaran Online",
    description: "Pengisian formulir dan unggah dokumen",
  },
  {
    date: "1 - 15 April 2025",
    title: "Verifikasi Dokumen",
    description: "Pengecekan kelengkapan berkas",
  },
  {
    date: "20 - 25 April 2025",
    title: "Seleksi",
    description: "Proses seleksi calon peserta didik",
  },
  {
    date: "1 Mei 2025",
    title: "Pengumuman",
    description: "Pengumuman hasil seleksi",
  },
  {
    date: "5 - 15 Mei 2025",
    title: "Daftar Ulang",
    description: "Pendaftaran ulang siswa yang diterima",
  },
];

const PPDB = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-hero py-16 lg:py-24">
          <div className="container-school">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-flex items-center gap-2 bg-background/20 text-background px-4 py-2 rounded-full text-sm font-medium mb-6">
                <CheckCircle2 className="w-4 h-4" />
                Pendaftaran Dibuka
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-background mb-4">
                Penerimaan Peserta Didik Baru
              </h1>
              <p className="text-xl text-background/90 mb-8">
                Tahun Ajaran 2025/2026
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 bg-background text-primary font-semibold px-8 py-4 rounded-xl hover:bg-background/90 transition-all"
                >
                  <ClipboardList className="w-5 h-5" />
                  Daftar Sekarang
                </a>
                <a
                  href="#panduan"
                  className="inline-flex items-center justify-center gap-2 bg-background/10 text-background border-2 border-background/30 font-semibold px-8 py-4 rounded-xl hover:bg-background/20 transition-all"
                >
                  <FileText className="w-5 h-5" />
                  Lihat Panduan
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Info Cards */}
        <section className="py-12 -mt-8">
          <div className="container-school">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-card rounded-xl shadow-lg p-6 border border-border">
                <div className="w-12 h-12 bg-primary-light rounded-lg flex items-center justify-center mb-4">
                  <CalendarDays className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Periode Pendaftaran</h3>
                <p className="text-sm text-muted-foreground">1 Januari - 31 Maret 2025</p>
              </div>
              <div className="bg-card rounded-xl shadow-lg p-6 border border-border">
                <div className="w-12 h-12 bg-secondary-light rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Kuota Penerimaan</h3>
                <p className="text-sm text-muted-foreground">90 Siswa (3 Kelas)</p>
              </div>
              <div className="bg-card rounded-xl shadow-lg p-6 border border-border">
                <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-school-yellow" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Usia Minimal</h3>
                <p className="text-sm text-muted-foreground">6 Tahun per Juli 2025</p>
              </div>
              <div className="bg-card rounded-xl shadow-lg p-6 border border-border">
                <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center mb-4">
                  <AlertCircle className="w-6 h-6 text-school-orange" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Biaya Pendaftaran</h3>
                <p className="text-sm text-muted-foreground">GRATIS</p>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-padding bg-muted/50">
          <div className="container-school">
            <div className="text-center mb-12">
              <h2 className="section-title">Jadwal PPDB</h2>
              <p className="section-subtitle">Tahapan proses penerimaan peserta didik baru</p>
            </div>
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                {/* Line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />
                
                {timeline.map((item, index) => (
                  <div key={index} className={`relative flex items-start gap-6 mb-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} hidden md:block`} />
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 z-10 relative">
                      <span className="text-sm font-bold text-primary-foreground">{index + 1}</span>
                    </div>
                    <div className="flex-1 bg-card rounded-xl p-5 border border-border shadow-sm">
                      <span className="text-sm text-primary font-medium">{item.date}</span>
                      <h4 className="font-bold text-foreground mt-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Requirements */}
        <section id="panduan" className="section-padding">
          <div className="container-school">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="section-title mb-2">Persyaratan Pendaftaran</h2>
                <p className="section-subtitle mb-8">
                  Dokumen yang harus disiapkan untuk pendaftaran PPDB
                </p>
                <ul className="space-y-3">
                  {requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-muted/50 rounded-2xl p-8">
                <h3 className="font-bold text-xl text-foreground mb-6">Unduh Dokumen</h3>
                <div className="space-y-3">
                  <a
                    href="#"
                    className="flex items-center gap-4 bg-card rounded-xl p-4 border border-border hover:border-primary transition-colors group"
                  >
                    <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center">
                      <Download className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        Formulir Pendaftaran
                      </h4>
                      <p className="text-sm text-muted-foreground">PDF - 245 KB</p>
                    </div>
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-4 bg-card rounded-xl p-4 border border-border hover:border-primary transition-colors group"
                  >
                    <div className="w-10 h-10 bg-secondary-light rounded-lg flex items-center justify-center">
                      <Download className="w-5 h-5 text-secondary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        Panduan PPDB Lengkap
                      </h4>
                      <p className="text-sm text-muted-foreground">PDF - 1.2 MB</p>
                    </div>
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-4 bg-card rounded-xl p-4 border border-border hover:border-primary transition-colors group"
                  >
                    <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
                      <Download className="w-5 h-5 text-school-yellow" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        Surat Edaran PPDB
                      </h4>
                      <p className="text-sm text-muted-foreground">PDF - 156 KB</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default PPDB;
