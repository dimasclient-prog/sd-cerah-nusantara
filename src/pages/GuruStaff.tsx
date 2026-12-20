import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GraduationCap } from "lucide-react";
import { useSchoolMock } from "@/context/SchoolMockContext";
import type { StaffRecord } from "@/data/mockSchoolData";
import { PageGuard, PageCustomSection } from "@/components/PageGuard";
import { usePageMeta } from "@/hooks/usePageMeta";

function getInitials(name: string) {
  const clean = name.replace(/^(Drs\.|H\.|Hj\.|Muh\.)\s*/i, "").split(",")[0];
  const parts = clean.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");
}

const StaffCard = ({ member, highlight = false }: { member: StaffRecord; highlight?: boolean }) => (
  <div
    className={`bg-card rounded-xl border p-5 flex items-start gap-4 ${
      highlight ? "border-primary/30" : "border-border"
    }`}
  >
    <div
      className={`w-14 h-14 rounded-xl flex items-center justify-center font-bold text-base shrink-0 ${
        highlight ? "bg-primary text-primary-foreground" : "bg-primary-light text-primary"
      }`}
    >
      {getInitials(member.name)}
    </div>
    <div className="min-w-0">
      <h4 className="font-bold text-foreground leading-snug">{member.name}</h4>
      <p className={`text-sm font-medium mt-0.5 ${highlight ? "text-primary" : "text-secondary"}`}>
        {member.position}
      </p>
      {member.mapel && <p className="text-xs text-muted-foreground mt-0.5">{member.mapel}</p>}
      <div className="flex items-center gap-1.5 mt-2">
        <GraduationCap className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
        <span className="text-xs text-muted-foreground truncate">{member.pendidikan}</span>
      </div>
      {member.nip && (
        <p className="text-xs text-muted-foreground/80 font-mono tabular-nums mt-1">
          NIP {member.nip}
        </p>
      )}
    </div>
  </div>
);

const GuruStaff = () => {
  const { settings, staffMembers } = useSchoolMock();
  const { title, description } = usePageMeta(
    "/profil/guru-staff",
    "Guru & Staff",
    `Tenaga pendidik dan kependidikan yang berdedikasi di ${settings.schoolName}`
  );

  const kepalaSekolahList = staffMembers.filter((m) => m.group === "kepala");
  const kepalaSekolah = kepalaSekolahList[0];
  const guruKelas = staffMembers.filter((m) => m.group === "guru_kelas");
  const guruMapel = staffMembers.filter((m) => m.group === "guru_mapel");
  const tenagaKependidikan = staffMembers.filter((m) => m.group === "tendik");

  return (
    <PageGuard path="/profil/guru-staff">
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

        <section className="py-8 -mt-6">
          <div className="container-school">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { value: `${kepalaSekolahList.length}`, label: "Kepala Sekolah" },
                { value: `${guruKelas.length}`, label: "Guru Kelas" },
                { value: `${guruMapel.length}`, label: "Guru Mata Pelajaran" },
                {
                  value: `${tenagaKependidikan.length}`,
                  label: "Tenaga Kependidikan",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card rounded-xl border border-border p-5 text-center"
                >
                  <div className="text-2xl font-bold text-foreground tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {kepalaSekolah && (
          <section className="section-padding bg-muted/40">
            <div className="container-school">
              <div className="text-center mb-8">
                <h2 className="section-title">Kepala Sekolah</h2>
              </div>
              <div className="max-w-sm mx-auto bg-card rounded-2xl border border-primary/25 p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-hero text-white text-xl font-bold flex items-center justify-center mx-auto mb-4">
                  {getInitials(kepalaSekolah.name)}
                </div>
                <h3 className="text-xl font-bold text-foreground">{kepalaSekolah.name}</h3>
                <p className="text-primary font-medium mt-1">{kepalaSekolah.position}</p>
                <p className="text-sm text-muted-foreground mt-2">{kepalaSekolah.pendidikan}</p>
                {kepalaSekolah.nip && (
                  <p className="text-xs text-muted-foreground font-mono tabular-nums mt-1.5">
                    NIP {kepalaSekolah.nip}
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        <section className="section-padding">
          <div className="container-school">
            <div className="text-center mb-10">
              <h2 className="section-title">Guru Kelas</h2>
              <p className="section-subtitle">Wali kelas setiap rombongan belajar</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {guruKelas.map((guru) => (
                <StaffCard key={guru.id} member={guru} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted/40">
          <div className="container-school">
            <div className="text-center mb-10">
              <h2 className="section-title">Guru Mata Pelajaran</h2>
              <p className="section-subtitle">Pendidik bidang studi khusus</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {guruMapel.map((guru) => (
                <StaffCard key={guru.id} member={guru} highlight />
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-school">
            <div className="text-center mb-10">
              <h2 className="section-title">Tenaga Kependidikan</h2>
              <p className="section-subtitle">Staf pendukung administrasi dan layanan sekolah</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {tenagaKependidikan.map((staf) => (
                <StaffCard key={staf.id} member={staf} />
              ))}
            </div>
          </div>
        </section>
        <PageCustomSection path="/profil/guru-staff" />
      </main>

      <Footer />
    </div>
    </PageGuard>
  );
};

export default GuruStaff;
