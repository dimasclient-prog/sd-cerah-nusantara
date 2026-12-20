import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Clock, Download, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { PageGuard, PageCustomSection } from "@/components/PageGuard";
import { usePageMeta } from "@/hooks/usePageMeta";

type Hari = "Senin" | "Selasa" | "Rabu" | "Kamis" | "Jumat" | "Sabtu";

interface JamPelajaran {
  jam: number;
  waktu: string;
  istirahat?: boolean;
}

interface MataPelajaran {
  mapel: string;
  guru?: string;
}

type JadwalKelas = {
  [K in Hari]: (MataPelajaran | null)[];
};

interface DataKelas {
  kelas: string;
  waliKelas: string;
  jadwal: JadwalKelas;
}

const jamPelajaran: JamPelajaran[] = [
  { jam: 1, waktu: "07.00 – 07.35" },
  { jam: 2, waktu: "07.35 – 08.10" },
  { jam: 3, waktu: "08.10 – 08.45" },
  { jam: 0, waktu: "08.45 – 09.00", istirahat: true },
  { jam: 4, waktu: "09.00 – 09.35" },
  { jam: 5, waktu: "09.35 – 10.10" },
  { jam: 6, waktu: "10.10 – 10.45" },
  { jam: 0, waktu: "10.45 – 11.00", istirahat: true },
  { jam: 7, waktu: "11.00 – 11.35" },
  { jam: 8, waktu: "11.35 – 12.10" },
];

const hariList: Hari[] = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const dataKelas: DataKelas[] = [
  {
    kelas: "Kelas 1",
    waliKelas: "Siti Rahayu, S.Pd.",
    jadwal: {
      Senin: [
        { mapel: "Upacara / PPKn" },
        { mapel: "PPKn" },
        { mapel: "Bahasa Indonesia" },
        null, // istirahat
        { mapel: "Bahasa Indonesia" },
        { mapel: "Matematika" },
        { mapel: "Matematika" },
        null,
        { mapel: "PJOK" },
        { mapel: "PJOK" },
      ],
      Selasa: [
        { mapel: "PAI & Budi Pekerti" },
        { mapel: "PAI & Budi Pekerti" },
        { mapel: "Bahasa Indonesia" },
        null,
        { mapel: "Bahasa Indonesia" },
        { mapel: "Matematika" },
        { mapel: "Seni & Budaya" },
        null,
        { mapel: "Seni & Budaya" },
        { mapel: "Pulang" },
      ],
      Rabu: [
        { mapel: "IPAS" },
        { mapel: "IPAS" },
        { mapel: "Bahasa Indonesia" },
        null,
        { mapel: "Matematika" },
        { mapel: "Matematika" },
        { mapel: "Bahasa Inggris" },
        null,
        { mapel: "Bahasa Inggris" },
        { mapel: "Pulang" },
      ],
      Kamis: [
        { mapel: "PPKn" },
        { mapel: "IPAS" },
        { mapel: "IPAS" },
        null,
        { mapel: "Bahasa Indonesia" },
        { mapel: "Matematika" },
        { mapel: "Muatan Lokal" },
        null,
        { mapel: "Muatan Lokal" },
        { mapel: "Pulang" },
      ],
      Jumat: [
        { mapel: "Senam / Kerja Bakti" },
        { mapel: "PAI & Budi Pekerti" },
        { mapel: "PAI & Budi Pekerti" },
        null,
        { mapel: "Bahasa Indonesia" },
        { mapel: "Matematika" },
        { mapel: "Pulang" },
        null,
        null,
        null,
      ],
      Sabtu: [
        { mapel: "PJOK" },
        { mapel: "PJOK" },
        { mapel: "Seni & Budaya" },
        null,
        { mapel: "Seni & Budaya" },
        { mapel: "Ekstrakurikuler" },
        { mapel: "Ekstrakurikuler" },
        null,
        null,
        null,
      ],
    },
  },
  {
    kelas: "Kelas 4",
    waliKelas: "Hendra Kurniawan, S.Pd.",
    jadwal: {
      Senin: [
        { mapel: "Upacara / PPKn" },
        { mapel: "PPKn" },
        { mapel: "Bahasa Indonesia" },
        null,
        { mapel: "Bahasa Indonesia" },
        { mapel: "Matematika" },
        { mapel: "Matematika" },
        null,
        { mapel: "IPAS" },
        { mapel: "IPAS" },
      ],
      Selasa: [
        { mapel: "PAI & Budi Pekerti" },
        { mapel: "PAI & Budi Pekerti" },
        { mapel: "Bahasa Indonesia" },
        null,
        { mapel: "Bahasa Indonesia" },
        { mapel: "Matematika" },
        { mapel: "Seni & Budaya" },
        null,
        { mapel: "Seni & Budaya" },
        { mapel: "Muatan Lokal" },
      ],
      Rabu: [
        { mapel: "PJOK" },
        { mapel: "PJOK" },
        { mapel: "PJOK" },
        null,
        { mapel: "Matematika" },
        { mapel: "Matematika" },
        { mapel: "Bahasa Inggris" },
        null,
        { mapel: "Bahasa Inggris" },
        { mapel: "Pulang" },
      ],
      Kamis: [
        { mapel: "IPAS" },
        { mapel: "IPAS" },
        { mapel: "PPKn" },
        null,
        { mapel: "PPKn" },
        { mapel: "Bahasa Indonesia" },
        { mapel: "Matematika" },
        null,
        { mapel: "Muatan Lokal" },
        { mapel: "Muatan Lokal" },
      ],
      Jumat: [
        { mapel: "Senam / Kerja Bakti" },
        { mapel: "PAI & Budi Pekerti" },
        { mapel: "PAI & Budi Pekerti" },
        null,
        { mapel: "Bahasa Indonesia" },
        { mapel: "Matematika" },
        { mapel: "Pulang" },
        null,
        null,
        null,
      ],
      Sabtu: [
        { mapel: "IPAS" },
        { mapel: "Seni & Budaya" },
        { mapel: "PPKn" },
        null,
        { mapel: "Ekstrakurikuler" },
        { mapel: "Ekstrakurikuler" },
        { mapel: "Ekstrakurikuler" },
        null,
        null,
        null,
      ],
    },
  },
  {
    kelas: "Kelas 6",
    waliKelas: "Wahyu Hidayat, S.Pd.",
    jadwal: {
      Senin: [
        { mapel: "Upacara / PPKn" },
        { mapel: "PPKn" },
        { mapel: "Bahasa Indonesia" },
        null,
        { mapel: "Bahasa Indonesia" },
        { mapel: "Matematika" },
        { mapel: "Matematika" },
        null,
        { mapel: "IPAS" },
        { mapel: "IPAS" },
      ],
      Selasa: [
        { mapel: "PAI & Budi Pekerti" },
        { mapel: "PAI & Budi Pekerti" },
        { mapel: "Matematika" },
        null,
        { mapel: "Matematika" },
        { mapel: "Bahasa Indonesia" },
        { mapel: "Bahasa Indonesia" },
        null,
        { mapel: "Seni & Budaya" },
        { mapel: "Seni & Budaya" },
      ],
      Rabu: [
        { mapel: "PJOK" },
        { mapel: "PJOK" },
        { mapel: "PJOK" },
        null,
        { mapel: "Matematika" },
        { mapel: "IPAS" },
        { mapel: "Bahasa Inggris" },
        null,
        { mapel: "Bahasa Inggris" },
        { mapel: "Muatan Lokal" },
      ],
      Kamis: [
        { mapel: "IPAS" },
        { mapel: "IPAS" },
        { mapel: "PPKn" },
        null,
        { mapel: "PPKn" },
        { mapel: "Bahasa Indonesia" },
        { mapel: "Matematika" },
        null,
        { mapel: "Muatan Lokal" },
        { mapel: "Muatan Lokal" },
      ],
      Jumat: [
        { mapel: "Senam / Kerja Bakti" },
        { mapel: "PAI & Budi Pekerti" },
        { mapel: "PAI & Budi Pekerti" },
        null,
        { mapel: "Bahasa Indonesia" },
        { mapel: "Matematika" },
        { mapel: "Pulang" },
        null,
        null,
        null,
      ],
      Sabtu: [
        { mapel: "Bimbingan Belajar" },
        { mapel: "Bimbingan Belajar" },
        { mapel: "Bimbingan Belajar" },
        null,
        { mapel: "Bimbingan Belajar" },
        { mapel: "Ekstrakurikuler" },
        { mapel: "Ekstrakurikuler" },
        null,
        null,
        null,
      ],
    },
  },
];

const mapelColor: Record<string, string> = {
  "PAI & Budi Pekerti": "bg-green-50 text-green-700 border-green-200",
  "PPKn": "bg-red-50 text-red-700 border-red-200",
  "Bahasa Indonesia": "bg-blue-50 text-blue-700 border-blue-200",
  "Matematika": "bg-purple-50 text-purple-700 border-purple-200",
  "IPAS": "bg-yellow-50 text-yellow-700 border-yellow-200",
  "PJOK": "bg-orange-50 text-orange-700 border-orange-200",
  "Seni & Budaya": "bg-pink-50 text-pink-700 border-pink-200",
  "Bahasa Inggris": "bg-cyan-50 text-cyan-700 border-cyan-200",
  "Muatan Lokal": "bg-teal-50 text-teal-700 border-teal-200",
  "Ekstrakurikuler": "bg-indigo-50 text-indigo-700 border-indigo-200",
  "Bimbingan Belajar": "bg-violet-50 text-violet-700 border-violet-200",
};

const getMapelColor = (mapel: string) => {
  for (const key of Object.keys(mapelColor)) {
    if (mapel.includes(key) || key.includes(mapel.split(" ")[0])) {
      return mapelColor[key];
    }
  }
  return "bg-gray-50 text-gray-600 border-gray-200";
};

const JadwalPelajaran = () => {
  const [selectedKelas, setSelectedKelas] = useState(0);
  const kelas = dataKelas[selectedKelas];
  const { title, description } = usePageMeta(
    "/akademik/jadwal",
    "Jadwal Pelajaran",
    "Jadwal kegiatan belajar mengajar SD Cerah Nusantara"
  );

  // Filter rows without istirahat for display (we'll handle them inline)
  const rows = jamPelajaran;

  return (
    <PageGuard path="/akademik/jadwal">
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Hero */}
          <section className="bg-gradient-hero py-16 lg:py-20">
            <div className="container-school">
              <div className="max-w-2xl mx-auto text-center">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-background mb-4">
                  {title}
                </h1>
                <p className="text-lg text-background/90">{description}</p>
              </div>
            </div>
          </section>

        {/* Info */}
        <section className="py-8 bg-muted/50 border-b border-border">
          <div className="container-school">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
                <span>Jadwal berlaku mulai 15 Juli 2024. Dapat berubah sewaktu-waktu atas keputusan sekolah.</span>
              </div>
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-primary/90 transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Unduh Jadwal
              </a>
            </div>
          </div>
        </section>

        {/* Selector Kelas */}
        <section className="py-8">
          <div className="container-school">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <span className="text-sm font-medium text-foreground whitespace-nowrap">Pilih Kelas:</span>
              <div className="flex flex-wrap gap-2">
                {dataKelas.map((d, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedKelas(i)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                      selectedKelas === i
                        ? "bg-primary text-primary-foreground border-primary shadow-sm"
                        : "bg-card text-foreground border-border hover:border-primary hover:text-primary"
                    }`}
                  >
                    {d.kelas}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tabel Jadwal */}
        <section className="section-padding pt-0">
          <div className="container-school">
            <Card className="overflow-hidden">
              <CardHeader className="bg-primary text-primary-foreground">
                <CardTitle className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    <span>Jadwal {kelas.kelas}</span>
                  </div>
                  <span className="text-sm font-normal opacity-90">Wali Kelas: {kelas.waliKelas}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead>
                    <tr className="bg-muted/60 border-b border-border">
                      <th className="text-left p-3 text-sm font-semibold text-foreground w-28">Jam / Waktu</th>
                      {hariList.map((hari) => (
                        <th key={hari} className="text-center p-3 text-sm font-semibold text-foreground">
                          {hari}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, rowIdx) => {
                      if (row.istirahat) {
                        return (
                          <tr key={rowIdx} className="bg-amber-50/60 border-t border-border">
                            <td className="p-2 text-xs text-amber-700 font-medium">
                              <div className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{row.waktu}</span>
                              </div>
                            </td>
                            <td colSpan={6} className="p-2 text-center text-xs text-amber-700 font-semibold tracking-wide uppercase">
                              — Istirahat —
                            </td>
                          </tr>
                        );
                      }

                      // Map jam number to actual index in day array (accounting for istirahat)
                      // jam 1,2,3 → index 0,1,2 | jam 4,5,6 → index 4,5,6 | jam 7,8 → index 8,9
                      const mapIdx = rowIdx;

                      return (
                        <tr key={rowIdx} className="border-t border-border hover:bg-muted/20">
                          <td className="p-3">
                            <div className="text-sm font-bold text-foreground">Jam {row.jam}</div>
                            <div className="text-xs text-muted-foreground">{row.waktu}</div>
                          </td>
                          {hariList.map((hari) => {
                            const cell = kelas.jadwal[hari][mapIdx];
                            if (!cell) {
                              return (
                                <td key={hari} className="p-2 text-center">
                                  <span className="text-xs text-muted-foreground/50">—</span>
                                </td>
                              );
                            }
                            if (cell.mapel === "Pulang") {
                              return (
                                <td key={hari} className="p-2 text-center">
                                  <span className="text-xs text-muted-foreground italic">Pulang</span>
                                </td>
                              );
                            }
                            return (
                              <td key={hari} className="p-2">
                                <span className={`block text-center text-xs font-medium px-2 py-1.5 rounded-lg border ${getMapelColor(cell.mapel)}`}>
                                  {cell.mapel}
                                </span>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Jadwal Kegiatan Harian */}
        <section className="section-padding bg-muted/50">
          <div className="container-school">
            <div className="text-center mb-10">
              <h2 className="section-title">Kegiatan Rutin Harian</h2>
              <p className="section-subtitle">Agenda tetap yang dilaksanakan setiap hari</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
              {[
                { waktu: "06.45 – 07.00", kegiatan: "Penyambutan Siswa", icon: "👋" },
                { waktu: "07.00 – 07.15", kegiatan: "Doa & Literasi Pagi", icon: "📖" },
                { waktu: "07.15 – 08.45", kegiatan: "KBM Jam 1–3", icon: "✏️" },
                { waktu: "08.45 – 09.00", kegiatan: "Istirahat Pertama", icon: "🍎" },
                { waktu: "09.00 – 10.45", kegiatan: "KBM Jam 4–6", icon: "📚" },
                { waktu: "10.45 – 11.00", kegiatan: "Istirahat Kedua", icon: "🍱" },
                { waktu: "11.00 – 12.10", kegiatan: "KBM Jam 7–8", icon: "🎓" },
                { waktu: "12.10 – 12.30", kegiatan: "Sholat Dzuhur Berjamaah", icon: "🕌" },
                { waktu: "12.30", kegiatan: "Pulang / Ekstrakurikuler", icon: "🏠" },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-xl border border-border p-4 flex items-center gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">{item.waktu}</p>
                    <p className="text-sm font-semibold text-foreground">{item.kegiatan}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <PageCustomSection path="/akademik/jadwal" />
      </main>

      <Footer />
    </div>
    </PageGuard>
  );
};

export default JadwalPelajaran;
