import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { PageGuard, PageCustomSection } from "@/components/PageGuard";
import { usePageMeta } from "@/hooks/usePageMeta";

interface PersonCard {
  name: string;
  position: string;
  nip?: string;
}

const kepalaSekolah: PersonCard = {
  name: "Drs. Ahmad Sudirman, M.Pd.",
  position: "Kepala Sekolah",
  nip: "196508151990031005",
};

const komiteSekolah: PersonCard = {
  name: "H. Bambang Wijaya",
  position: "Ketua Komite Sekolah",
};

const wakilKepala: PersonCard[] = [
  { name: "Siti Rahayu, S.Pd.", position: "Wakil Kepala Bidang Kurikulum", nip: "197203201995032001" },
  { name: "Budi Santoso, S.Pd.", position: "Wakil Kepala Bidang Kesiswaan", nip: "197506151999031002" },
];

const koordinator: PersonCard[] = [
  { name: "Dewi Lestari, S.Pd.", position: "Koordinator Kelas I – II" },
  { name: "Eko Prasetyo, S.Pd.", position: "Koordinator Kelas III – IV" },
  { name: "Rina Wati, S.Pd.", position: "Koordinator Kelas V – VI" },
];

const tenagaPendukung: PersonCard[] = [
  { name: "Agus Setiawan", position: "Kepala Tata Usaha" },
  { name: "Yuni Astuti", position: "Bendahara Sekolah" },
  { name: "Hendra Wijaya", position: "Petugas Perpustakaan" },
];

function getInitials(name: string) {
  const clean = name.replace(/^(Drs\.|H\.|Hj\.)\s*/i, "").split(",")[0];
  return clean
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");
}

const OrgCard = ({
  person,
  variant = "default",
  size = "md",
}: {
  person: PersonCard;
  variant?: "primary" | "secondary" | "default";
  size?: "lg" | "md" | "sm";
}) => {
  const widthMap = { lg: "w-56", md: "w-48", sm: "w-44" };
  const avatarMap = { lg: "w-16 h-16 text-lg", md: "w-14 h-14 text-base", sm: "w-12 h-12 text-sm" };

  return (
    <div className={cn("flex flex-col items-center", widthMap[size])}>
      <div
        className={cn(
          "rounded-full flex items-center justify-center font-bold mb-3 border",
          avatarMap[size],
          variant === "primary" && "bg-primary text-primary-foreground border-primary",
          variant === "secondary" && "bg-secondary text-secondary-foreground border-secondary",
          variant === "default" && "bg-primary-light text-primary border-border"
        )}
      >
        {getInitials(person.name)}
      </div>
      <div
        className={cn(
          "rounded-xl p-3.5 text-center w-full border",
          variant === "primary" && "bg-primary text-primary-foreground border-primary",
          variant === "secondary" && "bg-secondary text-secondary-foreground border-secondary",
          variant === "default" && "bg-card text-foreground border-border"
        )}
      >
        <h4 className="font-bold text-sm leading-tight mb-1">{person.name}</h4>
        <p
          className={cn(
            "text-xs leading-tight",
            variant === "default" ? "text-muted-foreground" : "text-white/90"
          )}
        >
          {person.position}
        </p>
        {person.nip && (
          <p
            className={cn(
              "text-[11px] font-mono tabular-nums mt-1.5",
              variant === "default" ? "text-muted-foreground" : "text-white/80"
            )}
          >
            NIP {person.nip}
          </p>
        )}
      </div>
    </div>
  );
};

const StrukturOrganisasi = () => {
  const { settings } = useSchoolMock();
  const { title, description } = usePageMeta(
    "/profil/struktur",
    "Struktur Organisasi",
    `Bagan kepemimpinan dan tata kelola ${settings.schoolName}`
  );

  return (
    <PageGuard path="/profil/struktur">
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

        <section className="section-padding overflow-x-auto">
          <div className="container-school">
            <div className="min-w-[720px] flex flex-col items-center space-y-8">
              {/* Kepala Sekolah & Komite */}
              <div className="flex items-center justify-center gap-12 lg:gap-20">
                <OrgCard person={komiteSekolah} variant="secondary" size="md" />
                <div className="w-16 h-px bg-border" />
                <OrgCard person={kepalaSekolah} variant="primary" size="lg" />
              </div>

              {/* Wakil Kepala */}
              <div className="w-full max-w-2xl border-t border-border pt-8">
                <p className="text-xs font-semibold text-muted-foreground text-center mb-5">
                  Wakil Kepala Sekolah
                </p>
                <div className="flex justify-center gap-8 md:gap-14">
                  {wakilKepala.map((wakil) => (
                    <OrgCard key={wakil.name} person={wakil} size="md" />
                  ))}
                </div>
              </div>

              {/* Koordinator Tingkat */}
              <div className="w-full max-w-3xl border-t border-border pt-8">
                <p className="text-xs font-semibold text-muted-foreground text-center mb-5">
                  Koordinator Tingkat Kelas
                </p>
                <div className="flex justify-center gap-6 md:gap-10">
                  {koordinator.map((person) => (
                    <OrgCard key={person.name} person={person} size="sm" />
                  ))}
                </div>
              </div>

              {/* Tenaga Kependidikan */}
              <div className="w-full max-w-3xl border-t border-border pt-8">
                <p className="text-xs font-semibold text-muted-foreground text-center mb-5">
                  Tenaga Kependidikan & Tata Usaha
                </p>
                <div className="flex justify-center gap-6 md:gap-10">
                  {tenagaPendukung.map((person) => (
                    <OrgCard key={person.name} person={person} size="sm" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <PageCustomSection path="/profil/struktur" />
      </main>

      <Footer />
    </div>
    </PageGuard>
  );
};

export default StrukturOrganisasi;
