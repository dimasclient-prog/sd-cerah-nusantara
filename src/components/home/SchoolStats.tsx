import { Users, GraduationCap, Award, Building2 } from "lucide-react";

const stats = [
  {
    id: 1,
    label: "Siswa Aktif",
    value: "450+",
    icon: Users,
    color: "text-primary",
    bgColor: "bg-primary-light",
  },
  {
    id: 2,
    label: "Tenaga Pendidik",
    value: "28",
    icon: GraduationCap,
    color: "text-secondary",
    bgColor: "bg-secondary-light",
  },
  {
    id: 3,
    label: "Prestasi",
    value: "50+",
    icon: Award,
    color: "text-school-yellow",
    bgColor: "bg-yellow-50",
  },
  {
    id: 4,
    label: "Ruang Kelas",
    value: "18",
    icon: Building2,
    color: "text-school-orange",
    bgColor: "bg-orange-50",
  },
];

export function SchoolStats() {
  return (
    <section className="py-12 lg:py-16 bg-card">
      <div className="container-school">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className="text-center animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-14 h-14 lg:w-16 lg:h-16 ${stat.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-3 lg:mb-4`}>
                <stat.icon className={`w-7 h-7 lg:w-8 lg:h-8 ${stat.color}`} />
              </div>
              <div className="text-2xl lg:text-4xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm lg:text-base text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
