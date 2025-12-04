import { Link } from "react-router-dom";
import { CalendarDays, FileText, ArrowRight, CheckCircle2 } from "lucide-react";

export function PPDBBanner() {
  const isOpen = true; // This would come from an API/CMS
  const academicYear = "2025/2026";
  const registrationDate = "1 Januari - 30 Juni 2025";

  return (
    <section className="relative py-8 lg:py-12 overflow-hidden">
      <div className="container-school">
        <div className="relative bg-gradient-hero rounded-2xl lg:rounded-3xl overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-background rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-background rounded-full translate-y-1/2 -translate-x-1/2" />
          </div>

          <div className="relative px-6 py-8 lg:px-12 lg:py-12">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-8">
              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className={isOpen ? "badge-open bg-background/20 text-background" : "badge-closed bg-background/20 text-background"}>
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    {isOpen ? "Pendaftaran Dibuka" : "Pendaftaran Ditutup"}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-background mb-3">
                  Penerimaan Peserta Didik Baru (PPDB)
                </h2>
                <p className="text-background/90 text-lg mb-4">
                  Tahun Ajaran {academicYear}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-background/80 text-sm">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4" />
                    <span>{registrationDate}</span>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 lg:flex-col xl:flex-row">
                <Link
                  to="/ppdb"
                  className="inline-flex items-center justify-center gap-2 bg-background text-primary font-semibold px-6 py-3.5 rounded-xl hover:bg-background/90 transition-all hover:shadow-lg group"
                >
                  <span>Daftar PPDB</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/ppdb#panduan"
                  className="inline-flex items-center justify-center gap-2 bg-background/10 text-background border-2 border-background/30 font-semibold px-6 py-3.5 rounded-xl hover:bg-background/20 transition-all"
                >
                  <FileText className="w-4 h-4" />
                  <span>Panduan PPDB</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
