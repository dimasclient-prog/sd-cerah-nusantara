import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle2, CalendarDays, User, ArrowLeft } from "lucide-react";
import { PROGRAM_DETAILS } from "@/data/mockSchoolData";
import { SchoolImage } from "@/components/SchoolImage";
import { Button } from "@/components/ui/button";
import { useSchoolMock } from "@/context/SchoolMockContext";

const ProgramDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { extracurriculars } = useSchoolMock();
  const program = slug ? PROGRAM_DETAILS[slug] : undefined;

  if (!program) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-md space-y-4">
            <h1 className="text-2xl font-bold text-foreground">Program Tidak Ditemukan</h1>
            <p className="text-sm text-muted-foreground">
              Halaman program yang Anda cari belum tersedia.
            </p>
            <Link to="/">
              <Button>Kembali ke Beranda</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const displayedActivities =
    slug === "ekstrakurikuler"
      ? extracurriculars.map((item) => ({
          name: item.name,
          day: item.schedule,
          detail: `${item.targetClass} · ${item.location} (Pembina: ${item.coach})`,
        }))
      : program.activities;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-hero py-14 lg:py-20">
          <div className="container-school">
            <div className="max-w-3xl">
              <p className="text-sm text-blue-100 font-medium mb-2">Program Unggulan Sekolah</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                {program.title}
              </h1>
              <p className="text-lg text-blue-100 leading-relaxed">{program.subtitle}</p>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-school">
            <div className="grid lg:grid-cols-2 gap-10 items-stretch mb-12">
              <div className="rounded-2xl overflow-hidden border border-border bg-muted min-h-[280px]">
                <SchoolImage
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between space-y-6">
                <div>
                  <h2 className="section-title mb-3">Tentang Program</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {program.description}
                  </p>

                  <div className="space-y-2.5 text-sm border-y border-border py-4 mb-6">
                    <div className="flex items-center gap-3">
                      <CalendarDays className="w-4 h-4 text-primary shrink-0" />
                      <span className="text-foreground">{program.schedule}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <User className="w-4 h-4 text-secondary shrink-0" />
                      <span className="text-foreground">Penanggung Jawab: {program.coordinator}</span>
                    </div>
                  </div>

                  <h3 className="font-bold text-base text-foreground mb-3">Fokus & Capaian</h3>
                  <ul className="space-y-2.5">
                    {program.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link to="/">
                    <Button variant="outline" className="gap-2">
                      <ArrowLeft className="w-4 h-4" />
                      Kembali ke Beranda
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-muted/40 rounded-2xl p-6 lg:p-8 border border-border">
              <h3 className="font-bold text-xl text-foreground mb-5">Jadwal & Rincian Kegiatan</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {displayedActivities.map((act) => (
                  <div key={act.name} className="bg-card rounded-xl p-5 border border-border">
                    <p className="text-xs font-semibold text-primary tabular-nums mb-1">{act.day}</p>
                    <h4 className="font-bold text-foreground mb-1">{act.name}</h4>
                    <p className="text-sm text-muted-foreground">{act.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProgramDetail;
