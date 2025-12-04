import { Link } from "react-router-dom";
import { 
  Palette, 
  BookOpen, 
  Leaf, 
  Trophy,
  ArrowRight
} from "lucide-react";

const programs = [
  {
    id: 1,
    title: "Ekstrakurikuler",
    description: "Pramuka, Seni, Olahraga, dan lebih banyak lagi",
    icon: Palette,
    href: "/program/ekstrakurikuler",
    color: "bg-school-blue",
    lightColor: "bg-school-blue-light",
  },
  {
    id: 2,
    title: "Program Literasi",
    description: "Membaca dan menulis untuk masa depan",
    icon: BookOpen,
    href: "/program/literasi",
    color: "bg-school-green",
    lightColor: "bg-school-green-light",
  },
  {
    id: 3,
    title: "Adiwiyata",
    description: "Sekolah peduli lingkungan",
    icon: Leaf,
    href: "/program/adiwiyata",
    color: "bg-school-yellow",
    lightColor: "bg-yellow-50",
  },
  {
    id: 4,
    title: "Prestasi Siswa",
    description: "Kebanggaan sekolah kami",
    icon: Trophy,
    href: "/program/prestasi",
    color: "bg-school-orange",
    lightColor: "bg-orange-50",
  },
];

export function ProgramBanners() {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-school">
        <div className="text-center mb-10 lg:mb-12">
          <h2 className="section-title">Program & Kegiatan</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Berbagai program unggulan untuk mengembangkan potensi siswa secara holistik
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {programs.map((program, index) => (
            <Link
              key={program.id}
              to={program.href}
              className="card-school group animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="p-6">
                <div className={`w-14 h-14 ${program.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <program.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {program.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {program.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Selengkapnya
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
