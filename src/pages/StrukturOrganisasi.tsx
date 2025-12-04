import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";

interface PersonCard {
  name: string;
  position: string;
  nip?: string;
  image: string;
}

const kepalaSekolah: PersonCard = {
  name: "Drs. Ahmad Sudirman, M.Pd.",
  position: "Kepala Sekolah",
  nip: "196508151990031005",
  image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
};

const komiteSekolah: PersonCard = {
  name: "H. Bambang Wijaya",
  position: "Ketua Komite Sekolah",
  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
};

const wakilKepala: PersonCard[] = [
  {
    name: "Siti Rahayu, S.Pd.",
    position: "Wakil Kepala Bidang Kurikulum",
    nip: "197203201995032001",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Budi Santoso, S.Pd.",
    position: "Wakil Kepala Bidang Kesiswaan",
    nip: "197506151999031002",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face",
  },
];

const koordinator: PersonCard[] = [
  {
    name: "Dewi Lestari, S.Pd.",
    position: "Koordinator Kelas 1-2",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Eko Prasetyo, S.Pd.",
    position: "Koordinator Kelas 3-4",
    image: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Rina Wati, S.Pd.",
    position: "Koordinator Kelas 5-6",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face",
  },
];

const tenagaPendukung: PersonCard[] = [
  {
    name: "Agus Setiawan",
    position: "Kepala Tata Usaha",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Yuni Astuti",
    position: "Bendahara Sekolah",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Hendra Wijaya",
    position: "Petugas Perpustakaan",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face",
  },
];

interface OrgCardProps {
  person: PersonCard;
  variant?: "primary" | "secondary" | "default";
  size?: "lg" | "md" | "sm";
  className?: string;
  delay?: number;
}

const OrgCard = ({ person, variant = "default", size = "md", className, delay = 0 }: OrgCardProps) => {
  const sizeClasses = {
    lg: "w-48 md:w-56",
    md: "w-40 md:w-48",
    sm: "w-36 md:w-44",
  };

  const imageSizeClasses = {
    lg: "w-24 h-24 md:w-28 md:h-28",
    md: "w-20 h-20 md:w-24 md:h-24",
    sm: "w-16 h-16 md:w-20 md:h-20",
  };

  const borderClasses = {
    primary: "border-primary ring-4 ring-primary/20",
    secondary: "border-secondary ring-4 ring-secondary/20",
    default: "border-border",
  };

  const bgClasses = {
    primary: "bg-gradient-primary",
    secondary: "bg-gradient-secondary",
    default: "bg-card",
  };

  const textClasses = {
    primary: "text-primary-foreground",
    secondary: "text-secondary-foreground",
    default: "text-foreground",
  };

  const subtextClasses = {
    primary: "text-primary-foreground/80",
    secondary: "text-secondary-foreground/80",
    default: "text-muted-foreground",
  };

  return (
    <div
      className={cn(
        "flex flex-col items-center animate-scale-in",
        sizeClasses[size],
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        className={cn(
          "rounded-full overflow-hidden border-4 mb-3 shadow-lg",
          imageSizeClasses[size],
          borderClasses[variant]
        )}
      >
        <img
          src={person.image}
          alt={person.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div
        className={cn(
          "rounded-xl p-3 md:p-4 text-center w-full shadow-card border",
          bgClasses[variant],
          variant === "default" && "border-border"
        )}
      >
        <h4
          className={cn(
            "font-bold text-sm md:text-base leading-tight mb-1",
            textClasses[variant]
          )}
        >
          {person.name}
        </h4>
        <p
          className={cn(
            "text-xs md:text-sm leading-tight",
            subtextClasses[variant]
          )}
        >
          {person.position}
        </p>
        {person.nip && (
          <p
            className={cn(
              "text-[10px] md:text-xs mt-1 opacity-70",
              subtextClasses[variant]
            )}
          >
            NIP: {person.nip}
          </p>
        )}
      </div>
    </div>
  );
};

const ConnectorLine = ({ className }: { className?: string }) => (
  <div className={cn("bg-border", className)} />
);

const StrukturOrganisasi = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-hero py-16 lg:py-20">
          <div className="container-school">
            <div className="max-w-2xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-background mb-4">
                Struktur Organisasi
              </h1>
              <p className="text-lg text-background/90">
                Bagan organisasi SD Negeri 1 Kota Contoh
              </p>
            </div>
          </div>
        </section>

        {/* Organization Chart */}
        <section className="section-padding overflow-x-auto">
          <div className="container-school">
            <div className="min-w-[800px] lg:min-w-0">
              {/* Top Level - Kepala Sekolah & Komite */}
              <div className="flex justify-center items-start gap-16 md:gap-24 lg:gap-32 mb-8">
                {/* Komite Sekolah */}
                <div className="flex flex-col items-center">
                  <OrgCard
                    person={komiteSekolah}
                    variant="secondary"
                    size="md"
                    delay={100}
                  />
                </div>

                {/* Connector */}
                <div className="flex items-center pt-16">
                  <ConnectorLine className="w-16 md:w-24 h-0.5" />
                </div>

                {/* Kepala Sekolah */}
                <div className="flex flex-col items-center">
                  <OrgCard
                    person={kepalaSekolah}
                    variant="primary"
                    size="lg"
                    delay={0}
                  />
                </div>
              </div>

              {/* Vertical Connector from Kepala Sekolah */}
              <div className="flex justify-center mb-8">
                <div className="flex flex-col items-center" style={{ marginLeft: '160px' }}>
                  <ConnectorLine className="w-0.5 h-8 bg-primary/30" />
                </div>
              </div>

              {/* Wakil Kepala */}
              <div className="flex justify-center mb-8">
                <div className="relative">
                  {/* Horizontal line */}
                  <div className="absolute top-0 left-1/4 right-1/4 h-0.5 bg-border" />
                  
                  <div className="flex justify-center gap-8 md:gap-16 lg:gap-24">
                    {wakilKepala.map((wakil, index) => (
                      <div key={index} className="flex flex-col items-center">
                        <ConnectorLine className="w-0.5 h-6 mb-2" />
                        <OrgCard
                          person={wakil}
                          variant="default"
                          size="md"
                          delay={200 + index * 100}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Vertical Connector */}
              <div className="flex justify-center mb-8">
                <ConnectorLine className="w-0.5 h-8" />
              </div>

              {/* Koordinator Level */}
              <div className="mb-12">
                <div className="text-center mb-6">
                  <span className="inline-block bg-muted px-4 py-2 rounded-full text-sm font-semibold text-muted-foreground">
                    Koordinator Tingkat
                  </span>
                </div>
                <div className="relative">
                  {/* Horizontal line */}
                  <div className="absolute top-0 left-[20%] right-[20%] h-0.5 bg-border" />
                  
                  <div className="flex justify-center gap-4 md:gap-8 lg:gap-12">
                    {koordinator.map((person, index) => (
                      <div key={index} className="flex flex-col items-center">
                        <ConnectorLine className="w-0.5 h-6 mb-2" />
                        <OrgCard
                          person={person}
                          variant="default"
                          size="sm"
                          delay={400 + index * 100}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Vertical Connector */}
              <div className="flex justify-center mb-8">
                <ConnectorLine className="w-0.5 h-8" />
              </div>

              {/* Tenaga Pendukung */}
              <div>
                <div className="text-center mb-6">
                  <span className="inline-block bg-muted px-4 py-2 rounded-full text-sm font-semibold text-muted-foreground">
                    Tenaga Kependidikan
                  </span>
                </div>
                <div className="relative">
                  {/* Horizontal line */}
                  <div className="absolute top-0 left-[20%] right-[20%] h-0.5 bg-border" />
                  
                  <div className="flex justify-center gap-4 md:gap-8 lg:gap-12">
                    {tenagaPendukung.map((person, index) => (
                      <div key={index} className="flex flex-col items-center">
                        <ConnectorLine className="w-0.5 h-6 mb-2" />
                        <OrgCard
                          person={person}
                          variant="default"
                          size="sm"
                          delay={700 + index * 100}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Legend */}
        <section className="pb-16">
          <div className="container-school">
            <div className="bg-muted/50 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto">
              <h3 className="font-bold text-lg text-foreground mb-4 text-center">
                Keterangan
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-gradient-primary" />
                  <span className="text-sm text-muted-foreground">Kepala Sekolah</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-gradient-secondary" />
                  <span className="text-sm text-muted-foreground">Komite Sekolah</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-card border-2 border-border" />
                  <span className="text-sm text-muted-foreground">Jabatan Struktural</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-0.5 bg-border" />
                  <span className="text-sm text-muted-foreground">Garis Koordinasi</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default StrukturOrganisasi;
