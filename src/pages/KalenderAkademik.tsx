import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CalendarDays, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSchoolMock } from "@/context/SchoolMockContext";
import type { CalendarEventItem } from "@/data/mockSchoolData";
import { cn } from "@/lib/utils";
import { PageGuard, PageCustomSection } from "@/components/PageGuard";
import { usePageMeta } from "@/hooks/usePageMeta";

const badgeColor: Record<CalendarEventItem["category"], string> = {
  libur: "bg-red-100 text-red-700 border-red-200",
  ujian: "bg-blue-100 text-blue-700 border-blue-200",
  kegiatan: "bg-emerald-100 text-emerald-700 border-emerald-200",
  ppdb: "bg-amber-100 text-amber-700 border-amber-200",
};

const badgeLabel: Record<CalendarEventItem["category"], string> = {
  libur: "Libur",
  ujian: "Ujian",
  kegiatan: "Kegiatan",
  ppdb: "PPDB",
};

const KalenderAkademik = () => {
  const { academicCalendar, settings } = useSchoolMock();
  const [semesterFilter, setSemesterFilter] = useState<"Semua" | "Ganjil" | "Genap">("Semua");
  const { title, description } = usePageMeta(
    "/akademik/kalender",
    "Kalender Akademik",
    `Jadwal kegiatan resmi ${settings.schoolName} Tahun Ajaran ${settings.ppdbAcademicYear}`
  );

  const filteredEvents = academicCalendar.filter(
    (item) => semesterFilter === "Semua" || item.semester === semesterFilter
  );

  return (
    <PageGuard path="/akademik/kalender">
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

        <section className="py-6 bg-muted/50 border-b border-border">
          <div className="container-school flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 justify-center">
              <span className="text-sm font-medium text-foreground">Keterangan:</span>
              {(Object.entries(badgeLabel) as [CalendarEventItem["category"], string][]).map(
                ([key, label]) => (
                  <span
                    key={key}
                    className={`text-xs font-medium px-2.5 py-1 rounded-md border ${badgeColor[key]}`}
                  >
                    {label}
                  </span>
                )
              )}
            </div>

            <div className="inline-flex items-center p-1 bg-card rounded-lg border border-border">
              {(["Semua", "Ganjil", "Genap"] as const).map((sem) => (
                <button
                  key={sem}
                  type="button"
                  onClick={() => setSemesterFilter(sem)}
                  className={cn(
                    "px-3 py-1 rounded-md text-xs font-semibold transition-colors",
                    semesterFilter === sem
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {sem === "Semua" ? "Semua" : `Semester ${sem}`}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-8">
          <div className="container-school">
            <div className="flex items-start gap-3 bg-primary/5 border border-primary/20 rounded-xl p-4">
              <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-sm text-foreground">
                Kalender akademik ini dapat diperbarui sewaktu-waktu oleh admin melalui menu
                Kegiatan sekolah.
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding pt-0">
          <div className="container-school">
            <Card className="overflow-hidden border-border">
              <CardHeader className="bg-primary text-primary-foreground">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <CalendarDays className="w-5 h-5" />
                  Daftar Agenda Akademik ({filteredEvents.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {filteredEvents.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-4 hover:bg-muted/30 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                        <span className="text-sm font-semibold text-primary tabular-nums sm:w-48 shrink-0">
                          {item.date}
                        </span>
                        <span className="text-sm sm:text-base text-foreground font-medium">
                          {item.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs text-muted-foreground">
                          Sem. {item.semester}
                        </span>
                        <span
                          className={`text-xs font-medium px-2.5 py-0.5 rounded-md border ${
                            badgeColor[item.category]
                          }`}
                        >
                          {badgeLabel[item.category]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
        <PageCustomSection path="/akademik/kalender" />
      </main>

      <Footer />
    </div>
    </PageGuard>
  );
};

export default KalenderAkademik;
