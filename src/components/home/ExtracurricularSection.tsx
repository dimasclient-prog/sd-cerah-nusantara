import { Link } from "react-router-dom";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SCHOOL_IMAGES } from "@/data/mockSchoolData";
import { SchoolImage } from "@/components/SchoolImage";

export function ExtracurricularSection() {
  const { extracurriculars } = useSchoolMock();

  if (extracurriculars.length === 0) return null;

  return (
    <section className="section-padding bg-background">
      <div className="container-school">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <h2 className="section-title">Ekstrakurikuler Sekolah</h2>
            <p className="section-subtitle">
              Wadah pengembangan bakat, minat, dan karakter siswa di luar jam pelajaran
            </p>
          </div>
          <Link
            to="/program/ekstrakurikuler"
            className="text-sm font-semibold text-primary hover:underline whitespace-nowrap shrink-0"
          >
            Lihat Detail Program
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {extracurriculars.map((item) => (
            <Link
              key={item.id}
              to="/program/ekstrakurikuler"
              className="card-school group flex flex-col overflow-hidden"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                <SchoolImage
                  src={item.imageUrl || SCHOOL_IMAGES.arts}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-5 lg:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-2 tabular-nums">
                    <span className="font-semibold text-primary">{item.targetClass}</span>
                    {item.schedule && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{item.schedule}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-border/70 flex items-center justify-between gap-3 text-xs text-muted-foreground">
                  <span className="truncate">Pembina: {item.coach || "-"}</span>
                  {item.location && <span className="truncate shrink-0">{item.location}</span>}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
