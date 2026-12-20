import { Link } from "react-router-dom";
import { CalendarDays, FileText, ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { useSchoolMock } from "@/context/SchoolMockContext";

export function PPDBBanner() {
  const { settings } = useSchoolMock();
  const isOpen = settings.ppdbOpen;

  return (
    <section className="relative py-8 lg:py-12">
      <div className="container-school">
        <div className="relative bg-gradient-hero rounded-2xl overflow-hidden border border-primary/20">
          <div className="relative px-6 py-8 lg:px-12 lg:py-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
              <div className="flex-1">
                <div className="flex items-center gap-2 text-sm font-medium text-blue-100 mb-2.5">
                  {isOpen ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-200 shrink-0" />
                  )}
                  <span>
                    {isOpen ? "Pendaftaran Dibuka" : "Pendaftaran Ditutup"}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Tahun Ajaran {settings.ppdbAcademicYear}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  Penerimaan Peserta Didik Baru (PPDB)
                </h2>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-blue-100 text-sm">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 shrink-0" />
                    <span className="tabular-nums">{settings.ppdbPeriod}</span>
                  </div>
                  <span aria-hidden="true" className="hidden sm:inline">·</span>
                  <span className="tabular-nums">Kuota: {settings.ppdbQuota}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/ppdb"
                  className="inline-flex items-center justify-center gap-2 bg-white text-primary font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Daftar PPDB</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/ppdb#panduan"
                  className="inline-flex items-center justify-center gap-2 border border-white/35 text-white font-semibold px-5 py-3 rounded-lg hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
                >
                  <FileText className="w-4 h-4" />
                  <span>Panduan</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
