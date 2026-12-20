import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Book, GraduationCap, Users, Target, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageGuard, PageCustomSection } from "@/components/PageGuard";
import { usePageMeta } from "@/hooks/usePageMeta";

const mataPelajaran = [
  { nama: "Pendidikan Agama dan Budi Pekerti", jam: 4 },
  { nama: "Pendidikan Pancasila", jam: 5 },
  { nama: "Bahasa Indonesia", jam: 7 },
  { nama: "Matematika", jam: 5 },
  { nama: "Ilmu Pengetahuan Alam dan Sosial (IPAS)", jam: 5 },
  { nama: "Pendidikan Jasmani Olahraga dan Kesehatan", jam: 4 },
  { nama: "Seni dan Budaya", jam: 4 },
  { nama: "Bahasa Inggris", jam: 2 },
  { nama: "Muatan Lokal", jam: 2 },
];

const programUnggulan = [
  {
    icon: Book,
    title: "Program Literasi",
    description: "Gerakan literasi sekolah untuk menumbuhkan minat baca dan budaya literasi siswa melalui kegiatan membaca 15 menit sebelum pembelajaran.",
  },
  {
    icon: Users,
    title: "Pembelajaran Berdiferensiasi",
    description: "Pendekatan pembelajaran yang menyesuaikan dengan kebutuhan, minat, dan gaya belajar setiap siswa.",
  },
  {
    icon: Target,
    title: "Projek Penguatan Profil Pelajar Pancasila",
    description: "Kegiatan kokurikuler berbasis projek untuk memperkuat pencapaian profil pelajar Pancasila.",
  },
  {
    icon: GraduationCap,
    title: "Ekstrakurikuler Terpadu",
    description: "Program pengembangan bakat dan minat siswa melalui berbagai kegiatan ekstrakurikuler.",
  },
];

const profilPelajar = [
  "Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia",
  "Berkebinekaan Global",
  "Bergotong Royong",
  "Mandiri",
  "Bernalar Kritis",
  "Kreatif",
];

const Kurikulum = () => {
  const { title, description } = usePageMeta(
    "/akademik/kurikulum",
    "Kurikulum Sekolah",
    "SD Cerah Nusantara menerapkan Kurikulum Merdeka untuk memberikan pembelajaran yang berpusat pada siswa"
  );

  return (
    <PageGuard path="/akademik/kurikulum">
      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-16">
          <div className="container-school text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{title}</h1>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">{description}</p>
          </div>
        </section>

      {/* Tentang Kurikulum Merdeka */}
      <section className="section-padding">
        <div className="container-school">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Kurikulum Merdeka
              </h2>
              <p className="text-muted-foreground mb-4">
                Kurikulum Merdeka adalah kurikulum dengan pembelajaran intrakurikuler yang beragam 
                di mana konten akan lebih optimal agar peserta didik memiliki cukup waktu untuk 
                mendalami konsep dan menguatkan kompetensi.
              </p>
              <p className="text-muted-foreground mb-6">
                Guru memiliki keleluasaan untuk memilih berbagai perangkat ajar sehingga pembelajaran 
                dapat disesuaikan dengan kebutuhan belajar dan minat peserta didik.
              </p>
              <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Book className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Tahun Ajaran 2024/2025</p>
                  <p className="text-sm text-muted-foreground">Implementasi Kurikulum Merdeka Penuh</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-accent to-accent/50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-foreground mb-4">Prinsip Pembelajaran</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Pembelajaran berpusat pada peserta didik</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Pembelajaran kontekstual dan relevan</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Asesmen sebagai bagian dari pembelajaran</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Kolaborasi dan gotong royong</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">Berorientasi pada masa depan</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Profil Pelajar Pancasila */}
      <section className="section-padding bg-secondary/30">
        <div className="container-school">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Profil Pelajar Pancasila
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Enam dimensi yang menjadi tujuan utama pembentukan karakter peserta didik
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {profilPelajar.map((profil, index) => (
              <div
                key={index}
                className="bg-background rounded-xl p-4 text-center shadow-sm border border-border hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl font-bold text-primary">{index + 1}</span>
                </div>
                <p className="text-sm font-medium text-foreground">{profil}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Struktur Kurikulum */}
      <section className="section-padding">
        <div className="container-school">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Struktur Kurikulum
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Mata pelajaran dan alokasi waktu pembelajaran per minggu
            </p>
          </div>
          <Card className="overflow-hidden">
            <CardHeader className="bg-primary text-primary-foreground">
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Alokasi Jam Pelajaran per Minggu
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-secondary/50">
                      <th className="text-left p-4 font-semibold text-foreground">No</th>
                      <th className="text-left p-4 font-semibold text-foreground">Mata Pelajaran</th>
                      <th className="text-center p-4 font-semibold text-foreground">Jam/Minggu</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mataPelajaran.map((mapel, index) => (
                      <tr key={index} className="border-t border-border hover:bg-secondary/20">
                        <td className="p-4 text-muted-foreground">{index + 1}</td>
                        <td className="p-4 text-foreground">{mapel.nama}</td>
                        <td className="p-4 text-center">
                          <span className="inline-flex items-center justify-center w-8 h-8 bg-primary/10 text-primary font-semibold rounded-full">
                            {mapel.jam}
                          </span>
                        </td>
                      </tr>
                    ))}
                    <tr className="border-t-2 border-primary bg-primary/5">
                      <td className="p-4"></td>
                      <td className="p-4 font-bold text-foreground">Total Jam Pelajaran</td>
                      <td className="p-4 text-center">
                        <span className="inline-flex items-center justify-center w-10 h-10 bg-primary text-primary-foreground font-bold rounded-full">
                          {mataPelajaran.reduce((sum, m) => sum + m.jam, 0)}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Program Unggulan */}
      <section className="section-padding bg-secondary/30">
        <div className="container-school">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Program Unggulan
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Program-program pembelajaran yang mendukung pengembangan potensi siswa
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {programUnggulan.map((program, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <program.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{program.title}</h3>
                      <p className="text-muted-foreground">{program.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <PageCustomSection path="/akademik/kurikulum" />
      <Footer />
    </div>
    </PageGuard>
  );
};

export default Kurikulum;
