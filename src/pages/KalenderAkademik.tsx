import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CalendarDays, Download, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface KegiatanItem {
  tanggal: string;
  kegiatan: string;
  kategori: "libur" | "ujian" | "kegiatan" | "ppdb";
}

const kegiatanList: KegiatanItem[] = [
  { tanggal: "15 Juli 2024", kegiatan: "Hari Pertama Masuk Sekolah TA 2024/2025", kategori: "kegiatan" },
  { tanggal: "19 – 23 Agustus 2024", kegiatan: "Penilaian Harian 1 (Kelas 4–6)", kategori: "ujian" },
  { tanggal: "16 September 2024", kegiatan: "Hari Ozon Sedunia / Kegiatan Lingkungan", kategori: "kegiatan" },
  { tanggal: "23 – 27 September 2024", kegiatan: "Penilaian Tengah Semester", kategori: "ujian" },
  { tanggal: "5 Oktober 2024", kegiatan: "Hari Guru Sedunia", kategori: "kegiatan" },
  { tanggal: "28 Oktober 2024", kegiatan: "Hari Sumpah Pemuda", kategori: "kegiatan" },
  { tanggal: "25 November 2024", kegiatan: "Hari Guru Nasional", kategori: "kegiatan" },
  { tanggal: "25 Nov – 7 Des 2024", kegiatan: "Penilaian Akhir Semester", kategori: "ujian" },
  { tanggal: "17 Agustus 2024", kegiatan: "Hari Kemerdekaan RI (Libur)", kategori: "libur" },
  { tanggal: "1 Oktober 2024", kegiatan: "Hari Kesaktian Pancasila (Libur)", kategori: "libur" },
  { tanggal: "10 November 2024", kegiatan: "Hari Pahlawan (Libur)", kategori: "libur" },
  { tanggal: "23 – 31 Desember 2024", kegiatan: "Libur Natal", kategori: "libur" },
  { tanggal: "2 Januari 2025", kegiatan: "Hari Pertama Masuk Semester 2", kategori: "kegiatan" },
  { tanggal: "27 Januari 2025", kegiatan: "Isra Mi'raj Nabi Muhammad SAW (Libur)", kategori: "libur" },
  { tanggal: "1 Februari 2025", kegiatan: "PPDB TA 2025/2026 Dibuka", kategori: "ppdb" },
  { tanggal: "17 – 21 Februari 2025", kegiatan: "Penilaian Harian 2", kategori: "ujian" },
  { tanggal: "1 Maret 2025", kegiatan: "Hari Jadi Sekolah (HUT ke-40)", kategori: "kegiatan" },
  { tanggal: "17 – 21 Maret 2025", kegiatan: "Penilaian Tengah Semester 2", kategori: "ujian" },
  { tanggal: "31 Maret 2025", kegiatan: "Tutup Pendaftaran PPDB Online", kategori: "ppdb" },
  { tanggal: "18 April 2025", kegiatan: "Wafat Yesus Kristus (Libur)", kategori: "libur" },
  { tanggal: "21 April 2025", kegiatan: "Hari Kartini", kategori: "kegiatan" },
  { tanggal: "1 Mei 2025", kegiatan: "Hari Buruh (Libur)", kategori: "libur" },
  { tanggal: "1 Mei 2025", kegiatan: "Pengumuman PPDB TA 2025/2026", kategori: "ppdb" },
  { tanggal: "2 Mei 2025", kegiatan: "Hari Pendidikan Nasional", kategori: "kegiatan" },
  { tanggal: "12 – 16 Mei 2025", kegiatan: "Penilaian Sumatif Akhir Jenjang (Kelas 6)", kategori: "ujian" },
  { tanggal: "20 Mei 2025", kegiatan: "Hari Kebangkitan Nasional", kategori: "kegiatan" },
  { tanggal: "26 Mei – 7 Juni 2025", kegiatan: "Penilaian Akhir Tahun (Kelas 1–5)", kategori: "ujian" },
  { tanggal: "14 Juni 2025", kegiatan: "Penerimaan Rapor / Kenaikan Kelas", kategori: "kegiatan" },
  { tanggal: "16 Juni – 14 Juli 2025", kegiatan: "Libur Kenaikan Kelas", kategori: "libur" },
];

const badgeColor: Record<KegiatanItem["kategori"], string> = {
  libur: "bg-red-100 text-red-700 border-red-200",
  ujian: "bg-blue-100 text-blue-700 border-blue-200",
  kegiatan: "bg-green-100 text-green-700 border-green-200",
  ppdb: "bg-orange-100 text-orange-700 border-orange-200",
};

const badgeLabel: Record<KegiatanItem["kategori"], string> = {
  libur: "Libur",
  ujian: "Ujian",
  kegiatan: "Kegiatan",
  ppdb: "PPDB",
};

const KalenderAkademik = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-hero py-16 lg:py-20">
          <div className="container-school">
            <div className="max-w-2xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-background mb-4">
                Kalender Akademik
              </h1>
              <p className="text-lg text-background/90">
                Jadwal kegiatan resmi SD Cerah Nusantara Tahun Ajaran 2024/2025
              </p>
            </div>
          </div>
        </section>

        <section className="py-8 bg-muted/50 border-b border-border">
          <div className="container-school">
            <div className="flex flex-wrap items-center gap-3 justify-center">
              <span className="text-sm font-medium text-foreground mr-2">Keterangan:</span>
              {(Object.entries(badgeLabel) as [KegiatanItem["kategori"], string][]).map(([key, label]) => (
                <span key={key} className={`text-xs font-medium px-3 py-1.5 rounded-full border ${badgeColor[key]}`}>
                  {label}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="py-8">
          <div className="container-school">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-primary/5 border border-primary/20 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">
                  Kalender ini bersifat tentatif dan dapat berubah mengikuti kebijakan Dinas Pendidikan.
                </p>
              </div>
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-primary/90 transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Unduh PDF
              </a>
            </div>
          </div>
        </section>

        <section className="section-padding pt-0">
          <div className="container-school">
            <Card className="overflow-hidden">
              <CardHeader className="bg-primary text-primary-foreground">
                <CardTitle className="flex items-center gap-2">
                  <CalendarDays className="w-5 h-5" />
                  Daftar Kegiatan
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {kegiatanList.map((item, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 hover:bg-muted/30 transition-colors">
                      <div className="w-24 flex-shrink-0">
                        <span className="text-sm font-medium text-muted-foreground">{item.tanggal}</span>
                      </div>
                      <div className="flex-1">
                        <span className="text-foreground">{item.kegiatan}</span>
                      </div>
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full border whitespace-nowrap flex-shrink-0 ${badgeColor[item.kategori]}`}>
                        {badgeLabel[item.kategori]}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default KalenderAkademik;
