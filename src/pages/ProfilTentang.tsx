import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  GraduationCap, 
  Award, 
  Users, 
  Building2,
  Target,
  Eye,
  CheckCircle2
} from "lucide-react";

const schoolData = [
  { label: "NPSN", value: "20104567" },
  { label: "Status", value: "Negeri" },
  { label: "Akreditasi", value: "A (Unggul)" },
  { label: "Tahun Berdiri", value: "1985" },
  { label: "Luas Tanah", value: "3.500 m²" },
  { label: "Kurikulum", value: "Kurikulum Merdeka" },
];

const ProfilTentang = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-hero py-16 lg:py-20">
          <div className="container-school">
            <div className="max-w-2xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-background mb-4">
                Tentang Sekolah
              </h1>
              <p className="text-lg text-background/90">
                Mengenal lebih dekat SD Negeri 1 Kota Contoh
              </p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="section-padding">
          <div className="container-school">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-in-left">
                <h2 className="section-title mb-4">Sejarah Sekolah</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  SD Negeri 1 Kota Contoh didirikan pada tahun 1985 sebagai bagian dari program pemerintah untuk memperluas akses pendidikan dasar yang berkualitas. Sejak awal berdiri, sekolah kami telah berkomitmen untuk memberikan pendidikan terbaik bagi anak-anak di wilayah Kota Contoh dan sekitarnya.
                </p>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Selama hampir empat dekade, SD Negeri 1 telah meluluskan ribuan siswa yang kini menjadi anggota masyarakat yang produktif dan berkontribusi positif bagi bangsa dan negara. Kami bangga dengan tradisi keunggulan akademik dan pembentukan karakter yang telah kami bangun selama bertahun-tahun.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Dengan dukungan dari pemerintah, masyarakat, dan orang tua siswa, sekolah kami terus berkembang dan beradaptasi dengan perkembangan zaman untuk mempersiapkan generasi penerus yang siap menghadapi tantangan masa depan.
                </p>
              </div>
              <div className="animate-slide-in-right">
                <img
                  src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=600&fit=crop"
                  alt="SD Negeri 1 Kota Contoh"
                  className="rounded-2xl shadow-lg w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="section-padding bg-muted/50">
          <div className="container-school">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card rounded-2xl p-8 border border-border animate-slide-up">
                <div className="w-14 h-14 bg-primary-light rounded-xl flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Visi</h3>
                <p className="text-muted-foreground leading-relaxed">
                  "Mewujudkan sekolah yang unggul dalam prestasi, berkarakter, beriman, dan berwawasan lingkungan untuk membentuk generasi penerus bangsa yang berkualitas."
                </p>
              </div>

              <div className="bg-card rounded-2xl p-8 border border-border animate-slide-up animation-delay-200">
                <div className="w-14 h-14 bg-secondary-light rounded-xl flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Misi</h3>
                <ul className="space-y-3">
                  {[
                    "Melaksanakan pembelajaran yang aktif, kreatif, efektif, dan menyenangkan",
                    "Menanamkan nilai-nilai religius dan karakter bangsa",
                    "Mengembangkan potensi siswa melalui kegiatan ekstrakurikuler",
                    "Menciptakan lingkungan sekolah yang bersih, sehat, dan nyaman",
                    "Membangun kerjasama yang harmonis dengan orang tua dan masyarakat",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* School Data */}
        <section className="section-padding">
          <div className="container-school">
            <div className="text-center mb-12">
              <h2 className="section-title">Data Sekolah</h2>
              <p className="section-subtitle">Informasi resmi tentang sekolah kami</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {schoolData.map((item, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-5 border border-border animate-scale-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                  <p className="text-lg font-bold text-foreground">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-gradient-hero">
          <div className="container-school">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Users, value: "450+", label: "Siswa Aktif" },
                { icon: GraduationCap, value: "28", label: "Tenaga Pendidik" },
                { icon: Award, value: "50+", label: "Prestasi" },
                { icon: Building2, value: "18", label: "Ruang Kelas" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-background/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-8 h-8 text-background" />
                  </div>
                  <div className="text-3xl lg:text-4xl font-bold text-background mb-1">
                    {stat.value}
                  </div>
                  <div className="text-background/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProfilTentang;
