import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GraduationCap, BookOpen, Award, Users } from "lucide-react";

interface StaffMember {
  name: string;
  position: string;
  pendidikan: string;
  mapel?: string;
  image: string;
  nip?: string;
}

const kepalaSekolah: StaffMember = {
  name: "Drs. Ahmad Sudirman, M.Pd.",
  position: "Kepala Sekolah",
  pendidikan: "S2 Manajemen Pendidikan",
  nip: "196508151990031005",
  image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
};

const guruKelas: StaffMember[] = [
  {
    name: "Siti Rahayu, S.Pd.",
    position: "Guru Kelas I-A",
    pendidikan: "S1 PGSD",
    nip: "197203201995032001",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Nurul Hidayah, S.Pd.",
    position: "Guru Kelas I-B",
    pendidikan: "S1 PGSD",
    nip: "197812052003122001",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Budi Santoso, S.Pd.",
    position: "Guru Kelas II-A",
    pendidikan: "S1 PGSD",
    nip: "197506151999031002",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Dewi Lestari, S.Pd.",
    position: "Guru Kelas II-B",
    pendidikan: "S1 Pendidikan Dasar",
    nip: "197902142005022003",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Eko Prasetyo, S.Pd.",
    position: "Guru Kelas III-A",
    pendidikan: "S1 PGSD",
    nip: "198001202006041001",
    image: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Rina Wati, S.Pd.",
    position: "Guru Kelas III-B",
    pendidikan: "S1 PGSD",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Hendra Kurniawan, S.Pd.",
    position: "Guru Kelas IV-A",
    pendidikan: "S1 PGSD",
    nip: "198203152007011002",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Maya Sari, S.Pd.",
    position: "Guru Kelas IV-B",
    pendidikan: "S1 Pendidikan Dasar",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Agus Triyono, S.Pd.",
    position: "Guru Kelas V-A",
    pendidikan: "S1 PGSD",
    nip: "197705102001121003",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Lilis Suryani, S.Pd.",
    position: "Guru Kelas V-B",
    pendidikan: "S1 PGSD",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Wahyu Hidayat, S.Pd.",
    position: "Guru Kelas VI-A",
    pendidikan: "S1 PGSD",
    nip: "197612202002121001",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Sri Mulyani, S.Pd.",
    position: "Guru Kelas VI-B",
    pendidikan: "S1 PGSD",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face",
  },
];

const guruMapel: StaffMember[] = [
  {
    name: "Muh. Fathurrohman, S.Pd.I",
    position: "Guru PAI",
    mapel: "Pendidikan Agama Islam",
    pendidikan: "S1 Pendidikan Agama Islam",
    nip: "198506102010011012",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Rudi Hartono, S.Pd.",
    position: "Guru PJOK",
    mapel: "Penjasorkes",
    pendidikan: "S1 Pend. Jasmani & Kesehatan",
    image: "https://images.unsplash.com/photo-1546961342-ea5f62d6d174?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Ani Ratnasari, S.Pd.",
    position: "Guru Seni Budaya",
    mapel: "Seni dan Budaya",
    pendidikan: "S1 Pendidikan Seni",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Joko Purnomo, S.Pd.",
    position: "Guru Bahasa Inggris",
    mapel: "Bahasa Inggris",
    pendidikan: "S1 Pendidikan Bahasa Inggris",
    image: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=400&h=400&fit=crop&crop=face",
  },
];

const tenagaKependidikan: StaffMember[] = [
  {
    name: "Agus Setiawan",
    position: "Kepala Tata Usaha",
    pendidikan: "D3 Administrasi",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Yuni Astuti",
    position: "Bendahara Sekolah",
    pendidikan: "S1 Akuntansi",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Hendra Wijaya",
    position: "Petugas Perpustakaan",
    pendidikan: "D3 Ilmu Perpustakaan",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Slamet Riyadi",
    position: "Petugas Kebersihan & Keamanan",
    pendidikan: "SMA",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
  },
];

interface StaffCardProps {
  member: StaffMember;
  highlight?: boolean;
}

const StaffCard = ({ member, highlight = false }: StaffCardProps) => (
  <div className={`bg-card rounded-2xl border overflow-hidden hover:shadow-lg transition-shadow group ${highlight ? "border-primary/30 shadow-md" : "border-border"}`}>
    <div className={`h-2 ${highlight ? "bg-gradient-hero" : "bg-muted"}`} />
    <div className="p-5 flex items-start gap-4">
      <img
        src={member.image}
        alt={member.name}
        className="w-16 h-16 rounded-xl object-cover flex-shrink-0 ring-2 ring-border group-hover:ring-primary/30 transition-all"
      />
      <div className="min-w-0">
        <h4 className="font-bold text-foreground leading-tight">{member.name}</h4>
        <p className={`text-sm font-medium mt-0.5 ${highlight ? "text-primary" : "text-secondary"}`}>
          {member.position}
        </p>
        {member.mapel && (
          <p className="text-xs text-muted-foreground mt-0.5">{member.mapel}</p>
        )}
        <div className="flex items-center gap-1.5 mt-2">
          <GraduationCap className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
          <span className="text-xs text-muted-foreground truncate">{member.pendidikan}</span>
        </div>
        {member.nip && (
          <p className="text-xs text-muted-foreground/70 mt-1">NIP: {member.nip}</p>
        )}
      </div>
    </div>
  </div>
);

const GuruStaff = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-hero py-16 lg:py-20">
          <div className="container-school">
            <div className="max-w-2xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-background mb-4">
                Guru & Staff
              </h1>
              <p className="text-lg text-background/90">
                Tenaga pendidik dan kependidikan yang berdedikasi di SD Cerah Nusantara
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-10 -mt-6">
          <div className="container-school">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Users, value: "1", label: "Kepala Sekolah" },
                { icon: BookOpen, value: `${guruKelas.length}`, label: "Guru Kelas" },
                { icon: Award, value: `${guruMapel.length}`, label: "Guru Mata Pelajaran" },
                { icon: GraduationCap, value: `${tenagaKependidikan.length}`, label: "Tenaga Kependidikan" },
              ].map((stat, i) => (
                <div key={i} className="bg-card rounded-xl shadow-md border border-border p-5 text-center">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Kepala Sekolah */}
        <section className="section-padding bg-muted/50">
          <div className="container-school">
            <div className="text-center mb-10">
              <h2 className="section-title">Kepala Sekolah</h2>
            </div>
            <div className="max-w-sm mx-auto">
              <div className="bg-card rounded-2xl border border-primary/30 shadow-lg overflow-hidden">
                <div className="h-2 bg-gradient-hero" />
                <div className="p-8 text-center">
                  <img
                    src={kepalaSekolah.image}
                    alt={kepalaSekolah.name}
                    className="w-28 h-28 rounded-full object-cover mx-auto mb-5 ring-4 ring-primary/20"
                  />
                  <h3 className="text-xl font-bold text-foreground">{kepalaSekolah.name}</h3>
                  <p className="text-primary font-medium mt-1">{kepalaSekolah.position}</p>
                  <div className="flex items-center justify-center gap-1.5 mt-2">
                    <GraduationCap className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{kepalaSekolah.pendidikan}</span>
                  </div>
                  {kepalaSekolah.nip && (
                    <p className="text-xs text-muted-foreground/70 mt-2">NIP: {kepalaSekolah.nip}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Guru Kelas */}
        <section className="section-padding">
          <div className="container-school">
            <div className="text-center mb-10">
              <h2 className="section-title">Guru Kelas</h2>
              <p className="section-subtitle">Wali kelas setiap rombongan belajar</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {guruKelas.map((guru, index) => (
                <StaffCard key={index} member={guru} />
              ))}
            </div>
          </div>
        </section>

        {/* Guru Mata Pelajaran */}
        <section className="section-padding bg-muted/50">
          <div className="container-school">
            <div className="text-center mb-10">
              <h2 className="section-title">Guru Mata Pelajaran</h2>
              <p className="section-subtitle">Guru bidang studi khusus</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {guruMapel.map((guru, index) => (
                <StaffCard key={index} member={guru} highlight />
              ))}
            </div>
          </div>
        </section>

        {/* Tenaga Kependidikan */}
        <section className="section-padding">
          <div className="container-school">
            <div className="text-center mb-10">
              <h2 className="section-title">Tenaga Kependidikan</h2>
              <p className="section-subtitle">Staf pendukung operasional sekolah</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {tenagaKependidikan.map((staf, index) => (
                <StaffCard key={index} member={staf} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default GuruStaff;
