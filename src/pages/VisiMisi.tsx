import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Target, CheckCircle2, Star, Lightbulb, Heart, Globe, Users, Leaf } from "lucide-react";
import { PageGuard, PageCustomSection } from "@/components/PageGuard";
import { usePageMeta } from "@/hooks/usePageMeta";

const misi = [
  {
    icon: Lightbulb,
    text: "Melaksanakan pembelajaran yang aktif, kreatif, efektif, dan menyenangkan berbasis Kurikulum Merdeka.",
  },
  {
    icon: Heart,
    text: "Menanamkan nilai-nilai religius, moral, dan karakter bangsa dalam setiap aspek kehidupan sekolah.",
  },
  {
    icon: Star,
    text: "Mengembangkan potensi siswa secara optimal melalui kegiatan intrakurikuler dan ekstrakurikuler.",
  },
  {
    icon: Globe,
    text: "Membekali siswa dengan literasi digital dan keterampilan abad ke-21 yang relevan dengan perkembangan zaman.",
  },
  {
    icon: Users,
    text: "Membangun kerjasama yang harmonis antara sekolah, orang tua, dan masyarakat dalam mendukung pendidikan.",
  },
  {
    icon: Leaf,
    text: "Menciptakan lingkungan sekolah yang bersih, sehat, aman, dan kondusif bagi tumbuh kembang peserta didik.",
  },
];

const nilaiUtama = [
  {
    label: "Religius",
    desc: "Beriman dan bertakwa kepada Tuhan Yang Maha Esa sebagai landasan seluruh aktivitas.",
    color: "bg-primary/10 text-primary border-primary/20",
  },
  {
    label: "Integritas",
    desc: "Jujur, disiplin, dan bertanggung jawab dalam setiap tindakan dan keputusan.",
    color: "bg-secondary/10 text-secondary border-secondary/20",
  },
  {
    label: "Inovatif",
    desc: "Mendorong kreativitas dan pemikiran kritis untuk menghadapi tantangan masa depan.",
    color: "bg-yellow-500/10 text-yellow-700 border-yellow-200",
  },
  {
    label: "Kolaboratif",
    desc: "Membangun kerjasama dan gotong royong antar warga sekolah dan komunitas.",
    color: "bg-orange-500/10 text-orange-700 border-orange-200",
  },
];

const VisiMisi = () => {
  const { title, description } = usePageMeta(
    "/profil/visi-misi",
    "Visi & Misi",
    "Arah dan tujuan SD Cerah Nusantara dalam membentuk generasi unggul"
  );

  return (
    <PageGuard path="/profil/visi-misi">
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Hero */}
          <section className="bg-gradient-hero py-16 lg:py-20">
            <div className="container-school">
              <div className="max-w-2xl mx-auto text-center">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-background mb-4">
                  {title}
                </h1>
                <p className="text-lg text-background/90">{description}</p>
              </div>
            </div>
          </section>

        {/* Visi */}
        <section className="section-padding">
          <div className="container-school">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-3xl p-10 md:p-14 text-center animate-scale-in">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Visi Sekolah</h2>
                <blockquote className="text-xl md:text-2xl font-semibold text-primary leading-relaxed italic">
                  "Mewujudkan sekolah yang unggul dalam prestasi, berkarakter mulia, beriman, dan
                  berwawasan lingkungan untuk membentuk generasi penerus bangsa yang berkualitas
                  dan siap menghadapi tantangan global."
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* Misi */}
        <section className="section-padding bg-muted/50">
          <div className="container-school">
            <div className="text-center mb-12">
              <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-7 h-7 text-secondary" />
              </div>
              <h2 className="section-title">Misi Sekolah</h2>
              <p className="section-subtitle">Langkah-langkah nyata dalam mewujudkan visi sekolah</p>
            </div>

            <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              {misi.map((item, index) => (
                <div
                  key={index}
                  className="bg-card rounded-2xl p-6 border border-border flex items-start gap-4 animate-slide-up hover:shadow-md transition-shadow"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <p className="text-foreground leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Nilai Utama */}
        <section className="section-padding">
          <div className="container-school">
            <div className="text-center mb-12">
              <h2 className="section-title">Nilai-Nilai Utama</h2>
              <p className="section-subtitle">Prinsip yang menjadi fondasi budaya sekolah kami</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
              {nilaiUtama.map((nilai, index) => (
                <div
                  key={index}
                  className={`rounded-2xl p-6 border text-center animate-scale-in ${nilai.color}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <h3 className="text-xl font-bold mb-2">{nilai.label}</h3>
                  <p className="text-sm leading-relaxed opacity-80">{nilai.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tujuan Sekolah */}
        <section className="section-padding bg-muted/50">
          <div className="container-school">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="section-title">Tujuan Sekolah</h2>
                <p className="section-subtitle">Target yang ingin dicapai dalam jangka menengah dan panjang</p>
              </div>
              <div className="bg-card rounded-2xl border border-border p-8 space-y-4">
                {[
                  "Meningkatkan rata-rata nilai hasil belajar siswa secara berkelanjutan setiap tahun ajaran.",
                  "Mencapai akreditasi A (Unggul) dan mempertahankannya melalui peningkatan mutu yang konsisten.",
                  "Menghasilkan lulusan yang siap melanjutkan ke jenjang SMP unggulan pilihan.",
                  "Meraih prestasi tingkat kabupaten, provinsi, dan nasional di bidang akademik dan non-akademik.",
                  "Mewujudkan sekolah ramah anak dengan lingkungan belajar yang aman, inklusif, dan menyenangkan.",
                  "Memberdayakan guru dan tenaga kependidikan melalui pengembangan kompetensi yang berkelanjutan.",
                ].map((tujuan, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="w-7 h-7 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <p className="text-foreground leading-relaxed">{tujuan}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <PageCustomSection path="/profil/visi-misi" />
      </main>

      <Footer />
    </div>
    </PageGuard>
  );
};

export default VisiMisi;
