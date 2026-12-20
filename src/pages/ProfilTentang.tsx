import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle2 } from "lucide-react";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SCHOOL_IMAGES } from "@/data/mockSchoolData";
import { SchoolImage } from "@/components/SchoolImage";
import { PageGuard, PageCustomSection } from "@/components/PageGuard";
import { usePageMeta } from "@/hooks/usePageMeta";

const ProfilTentang = () => {
  const { settings, facilities } = useSchoolMock();
  const { title, description } = usePageMeta(
    "/profil/tentang",
    "Tentang Sekolah",
    `Mengenal lebih dekat profil dan perjalanan ${settings.schoolName}`
  );

  const schoolData = [
    { label: "NPSN", value: settings.npsn },
    { label: "Status", value: "Negeri" },
    { label: "Akreditasi", value: settings.accreditation },
    { label: "Tahun Berdiri", value: "1985" },
    { label: "Luas Lahan", value: "3.500 m²" },
    { label: "Kurikulum", value: "Kurikulum Merdeka" },
  ];

  return (
    <PageGuard path="/profil/tentang">
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="bg-gradient-hero py-14 lg:py-20">
            <div className="container-school">
              <div className="max-w-2xl mx-auto text-center">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {title}
                </h1>
                <p className="text-lg text-blue-100">{description}</p>
              </div>
            </div>
          </section>

        <section className="section-padding">
          <div className="container-school">
            <div className="grid lg:grid-cols-2 gap-10 items-stretch">
              <div>
                <h2 className="section-title mb-4">Sejarah & Komitmen Kami</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {settings.schoolName} didirikan pada tahun 1985 sebagai bagian dari upaya memperluas
                  akses pendidikan dasar yang bermutu. Sejak awal berdiri, sekolah kami berkomitmen
                  memberikan pembelajaran yang ramah anak, inklusif, dan berorientasi pada pembentukan karakter.
                </p>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Selama hampir empat dekade, ratusan angkatan alumni telah melanjutkan pendidikan
                  ke jenjang lebih tinggi dengan bekal literasi, numerasi, dan budi pekerti yang kuat.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Dengan dukungan penuh komite sekolah, orang tua, dan masyarakat sekitar, kami terus
                  memperbarui ruang belajar, perpustakaan, serta program Adiwiyata agar siswa tumbuh optimal.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden border border-border bg-muted min-h-[280px]">
                <SchoolImage
                  src={SCHOOL_IMAGES.campus}
                  alt={`Gedung ${settings.schoolName}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted/40">
          <div className="container-school">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card rounded-2xl p-8 border border-border">
                <h3 className="text-2xl font-bold text-foreground mb-3">Visi</h3>
                <p className="text-muted-foreground leading-relaxed">
                  “Mewujudkan sekolah yang unggul dalam prestasi, berkarakter mulia, gemar berliterasi,
                  dan berwawasan lingkungan untuk menyiapkan generasi pembelajar masa depan.”
                </p>
              </div>

              <div className="bg-card rounded-2xl p-8 border border-border">
                <h3 className="text-2xl font-bold text-foreground mb-3">Misi</h3>
                <ul className="space-y-3">
                  {[
                    "Melaksanakan pembelajaran aktif, kreatif, efektif, dan menyenangkan",
                    "Menanamkan nilai religius, gotong royong, dan karakter kebangsaan",
                    "Mengembangkan minat bakat siswa melalui literasi dan ekstrakurikuler",
                    "Menjaga lingkungan belajar yang bersih, hijau, sehat, dan aman",
                    "Membangun kemitraan harmonis bersama orang tua dan masyarakat",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-school space-y-12">
            <div>
              <div className="text-center mb-10">
                <h2 className="section-title">Identitas Resmi Sekolah</h2>
                <p className="section-subtitle">Data pokok satuan pendidikan {settings.schoolName}</p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
                {schoolData.map((item) => (
                  <div key={item.label} className="bg-card rounded-xl p-5 border border-border">
                    <p className="text-xs font-medium text-muted-foreground mb-1">{item.label}</p>
                    <p className="text-lg font-bold text-foreground tabular-nums">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-center mb-10">
                <h2 className="section-title">Sarana &amp; Prasarana</h2>
                <p className="section-subtitle">Fasilitas penunjang pembelajaran siswa</p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
                {facilities.map((fac) => (
                  <div key={fac.id} className="bg-card rounded-xl p-5 border border-border">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-bold text-foreground">{fac.name}</h3>
                      <span className="text-xs font-semibold text-primary tabular-nums shrink-0">
                        {fac.quantity} {fac.unit}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {fac.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <PageCustomSection path="/profil/tentang" />
      </main>

      <Footer />
    </div>
    </PageGuard>
  );
};

export default ProfilTentang;
