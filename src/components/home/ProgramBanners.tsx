import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const programs = [
  {
    id: "01",
    title: "Ekstrakurikuler",
    description: "Pramuka, seni angklung, tari daerah, olahraga prestasi, dan klub sains.",
    href: "/program/ekstrakurikuler",
  },
  {
    id: "02",
    title: "Program Literasi",
    description: "Pembiasaan membaca 15 menit pagi, sudut baca kelas, dan Jumat bercerita.",
    href: "/program/literasi",
  },
  {
    id: "03",
    title: "Sekolah Adiwiyata",
    description: "Kebun organik siswa, bank sampah cilik, dan pembiasaan peduli lingkungan.",
    href: "/program/adiwiyata",
  },
  {
    id: "04",
    title: "Prestasi Siswa",
    description: "Pembinaan intensif OSN Matematika & IPA, FLS2N seni, dan O2SN olahraga.",
    href: "/program/prestasi",
  },
];

export function ProgramBanners() {
  return (
    <section className="section-padding bg-muted/40">
      <div className="container-school">
        <div className="max-w-2xl mb-10">
          <h2 className="section-title">Program &amp; Kegiatan Unggulan</h2>
          <p className="section-subtitle">
            Mengembangkan karakter, literasi, kepedulian lingkungan, dan prestasi setiap siswa
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {programs.map((program) => (
            <Link
              key={program.id}
              to={program.href}
              className="card-school group p-6 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block font-mono text-xs font-semibold text-primary tabular-nums mb-4">
                  {program.id}.
                </span>
                <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {program.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {program.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Detail Program
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
