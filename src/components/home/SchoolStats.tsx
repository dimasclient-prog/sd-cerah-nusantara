import { useSchoolMock } from "@/context/SchoolMockContext";

export function SchoolStats() {
  const { studentStats, staffMembers, facilities, settings } = useSchoolMock();

  const totalStudents = studentStats.reduce(
    (sum, item) => sum + item.maleCount + item.femaleCount,
    0
  );
  const totalEducators = staffMembers.filter((m) => m.group !== "tendik").length;
  const classroomFacility = facilities.find((f) =>
    f.name.toLowerCase().includes("ruang kelas")
  );
  const totalClassrooms = classroomFacility ? classroomFacility.quantity : 18;

  const stats = [
    {
      id: 1,
      value: `${totalStudents}`,
      label: "Siswa Aktif",
      detail: `Kelas I sampai VI (${studentStats.reduce((s, g) => s + g.rombel, 0)} rombel)`,
    },
    {
      id: 2,
      value: `${totalEducators}`,
      label: "Tenaga Pendidik",
      detail: "Kepala sekolah & guru aktif",
    },
    {
      id: 3,
      value: settings.achievementsCount || "54",
      label: "Prestasi Siswa",
      detail: "Tingkat kabupaten & provinsi",
    },
    {
      id: 4,
      value: `${totalClassrooms}`,
      label: "Ruang Kelas",
      detail: "Dilengkapi sudut baca & proyektor",
    },
  ];

  return (
    <section className="py-10 lg:py-12 bg-card border-y border-border">
      <div className="container-school">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-border">
          {stats.map((stat) => (
            <div key={stat.id} className="py-4 px-4 lg:px-8 first:pl-0 last:pr-0">
              <div className="text-3xl lg:text-4xl font-bold text-foreground tabular-nums mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-foreground">{stat.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
