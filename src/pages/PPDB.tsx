import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  FileText,
  CheckCircle2,
  Download,
  ClipboardList,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useSchoolMock } from "@/context/SchoolMockContext";
import type { PPDBSubmission } from "@/data/mockSchoolData";
import { PageGuard, PageCustomSection } from "@/components/PageGuard";
import { usePageMeta } from "@/hooks/usePageMeta";

const requirements = [
  "Fotokopi Akta Kelahiran (2 lembar)",
  "Fotokopi Kartu Keluarga (2 lembar)",
  "Fotokopi KTP Orang Tua/Wali (2 lembar)",
  "Pas foto 3x4 berwarna (4 lembar)",
  "Surat Keterangan Sehat dari Dokter/Puskesmas",
  "Ijazah TK/PAUD (jika ada)",
];

const timeline = [
  {
    date: "1 Januari – 31 Maret 2026",
    title: "Pendaftaran Online & Luring",
    description: "Pengisian formulir pendaftaran calon peserta didik baru.",
  },
  {
    date: "1 – 15 April 2026",
    title: "Verifikasi Dokumen",
    description: "Pengecekan kelengkapan berkas administrasi di tata usaha sekolah.",
  },
  {
    date: "20 – 24 April 2026",
    title: "Pemetaan Kesiapan Belajar",
    description: "Observasi ringan dan perkenalan lingkungan sekolah untuk calon siswa.",
  },
  {
    date: "2 Mei 2026",
    title: "Pengumuman Hasil Seleksi",
    description: "Pengumuman resmi di website sekolah dan papan informasi kampus.",
  },
  {
    date: "5 – 15 Mei 2026",
    title: "Daftar Ulang",
    description: "Konfirmasi daftar ulang bagi peserta didik yang dinyatakan diterima.",
  },
];

const downloadableDocs = [
  {
    title: "Formulir Pendaftaran PPDB",
    meta: "PDF · 245 KB",
    summary: "Formulir cetak pendaftaran calon siswa kelas I Tahun Ajaran 2026/2027.",
  },
  {
    title: "Panduan PPDB Lengkap",
    meta: "PDF · 1,2 MB",
    summary: "Alur pendaftaran, jalur zonasi/afirmasi, dan jadwal daftar ulang lengkap.",
  },
  {
    title: "Surat Edaran Kepala Sekolah",
    meta: "PDF · 156 KB",
    summary: "Ketentuan resmi penerimaan peserta didik baru SD Cerah Nusantara.",
  },
];

const PPDB = () => {
  const { settings, submitPPDB } = useSchoolMock();
  const { title, description } = usePageMeta(
    "/ppdb",
    "Penerimaan Peserta Didik Baru",
    `Daftarkan putra-putri Anda ke ${settings.schoolName} secara gratis dan transparan.`
  );
  const [formOpen, setFormOpen] = useState(false);
  const [receipt, setReceipt] = useState<PPDBSubmission | null>(null);
  const [docPreview, setDocPreview] = useState<(typeof downloadableDocs)[0] | null>(null);

  const [studentName, setStudentName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState<"Laki-laki" | "Perempuan">("Laki-laki");
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [previousSchool, setPreviousSchool] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !birthDate || !parentName.trim() || !phone.trim() || !address.trim()) {
      toast.error("Mohon lengkapi seluruh kolom wajib formulir PPDB");
      return;
    }

    const created = submitPPDB({
      studentName: studentName.trim(),
      birthDate,
      gender,
      parentName: parentName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      previousSchool: previousSchool.trim() || "TK / PAUD Setempat",
    });

    setReceipt(created);
    toast.success(`Pendaftaran berhasil! Nomor: ${created.registrationNumber}`);
    setStudentName("");
    setBirthDate("");
    setParentName("");
    setPhone("");
    setPreviousSchool("");
    setAddress("");
  };

  return (
    <PageGuard path="/ppdb">
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="bg-gradient-hero py-14 lg:py-20">
            <div className="container-school">
              <div className="max-w-3xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 text-blue-100 text-sm font-medium mb-4">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  <span>{settings.ppdbOpen ? "Pendaftaran Dibuka" : "Pendaftaran Ditutup"}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Tahun Ajaran {settings.ppdbAcademicYear}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {title}
                </h1>
                <p className="text-lg text-blue-100 mb-8 max-w-xl mx-auto">{description}</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Button
                  size="lg"
                  onClick={() => {
                    setReceipt(null);
                    setFormOpen(true);
                  }}
                  className="bg-white text-primary hover:bg-blue-50 font-semibold gap-2"
                >
                  <ClipboardList className="w-5 h-5" />
                  Isi Formulir Online
                </Button>
                <a
                  href="#panduan"
                  className="inline-flex items-center justify-center gap-2 border border-white/40 text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-white/15 transition-colors whitespace-nowrap"
                >
                  <FileText className="w-5 h-5" />
                  Lihat Persyaratan
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 -mt-6">
          <div className="container-school">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-card rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-foreground mb-1">Periode Pendaftaran</h3>
                <p className="text-sm text-muted-foreground tabular-nums">{settings.ppdbPeriod}</p>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-foreground mb-1">Kuota Penerimaan</h3>
                <p className="text-sm text-muted-foreground tabular-nums">{settings.ppdbQuota}</p>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-foreground mb-1">Usia Minimal</h3>
                <p className="text-sm text-muted-foreground tabular-nums">{settings.ppdbMinAge}</p>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-foreground mb-1">Biaya Pendaftaran</h3>
                <p className="text-sm text-muted-foreground font-semibold">
                  {settings.ppdbFeeLabel}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted/40">
          <div className="container-school">
            <div className="text-center mb-12">
              <h2 className="section-title">Jadwal & Tahapan PPDB</h2>
              <p className="section-subtitle">Alur proses penerimaan peserta didik baru</p>
            </div>
            <div className="max-w-3xl mx-auto space-y-4">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-5 border border-border flex items-start gap-4"
                >
                  <div className="w-9 h-9 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-bold text-sm tabular-nums shrink-0">
                    0{index + 1}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-primary tabular-nums mb-0.5">
                      {item.date}
                    </p>
                    <h4 className="font-bold text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="panduan" className="section-padding">
          <div className="container-school">
            <div className="grid lg:grid-cols-2 gap-10 items-start">
              <div>
                <h2 className="section-title mb-2">Persyaratan Pendaftaran</h2>
                <p className="section-subtitle mb-6">
                  Dokumen yang perlu disiapkan oleh orang tua/wali calon siswa
                </p>
                <ul className="space-y-3">
                  {requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-muted/50 rounded-2xl p-6 lg:p-8 border border-border">
                <h3 className="font-bold text-xl text-foreground mb-5">Dokumen Informasi PPDB</h3>
                <div className="space-y-3">
                  {downloadableDocs.map((doc) => (
                    <button
                      type="button"
                      key={doc.title}
                      onClick={() => setDocPreview(doc)}
                      className="w-full text-left flex items-center gap-4 bg-card rounded-xl p-4 border border-border hover:border-primary transition-colors group"
                    >
                      <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center shrink-0">
                        <Download className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {doc.title}
                        </h4>
                        <p className="text-xs text-muted-foreground tabular-nums">{doc.meta}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <PageCustomSection path="/ppdb" />
      </main>

      <Footer />

      {/* Online PPDB Mockup Modal */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {receipt ? "Bukti Pendaftaran PPDB (Mockup)" : `Formulir PPDB ${settings.ppdbAcademicYear}`}
            </DialogTitle>
            <DialogDescription>
              {receipt
                ? "Simpan nomor pendaftaran ini untuk proses verifikasi berkas di sekolah."
                : "Isi data calon siswa dan orang tua/wali untuk simulasi pendaftaran online."}
            </DialogDescription>
          </DialogHeader>

          {receipt ? (
            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-xl bg-secondary-light border border-secondary/20 space-y-1">
                <p className="text-xs font-medium text-secondary">Nomor Pendaftaran</p>
                <p className="text-xl font-bold font-mono text-foreground tabular-nums">
                  {receipt.registrationNumber}
                </p>
                <p className="text-xs text-muted-foreground">Status: {receipt.status}</p>
              </div>
              <div className="text-sm space-y-2 border border-border rounded-xl p-4">
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Nama Calon Siswa</span>
                  <span className="font-medium text-foreground">{receipt.studentName}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Orang Tua / Wali</span>
                  <span className="font-medium text-foreground">{receipt.parentName}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">No. Telepon</span>
                  <span className="font-medium text-foreground tabular-nums">{receipt.phone}</span>
                </div>
              </div>
              <Button className="w-full" onClick={() => setFormOpen(false)}>
                Selesai
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="studentName">Nama Lengkap Calon Siswa *</Label>
                <Input
                  id="studentName"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Contoh: Nadia Putri Pratama"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="birthDate">Tanggal Lahir *</Label>
                  <Input
                    id="birthDate"
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="gender">Jenis Kelamin *</Label>
                  <select
                    id="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value as "Laki-laki" | "Perempuan")}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="parentName">Nama Orang Tua / Wali *</Label>
                  <Input
                    id="parentName"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Nama ayah/ibu"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone">No. WhatsApp / Telepon *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="previousSchool">Asal TK / PAUD (Opsional)</Label>
                <Input
                  id="previousSchool"
                  value={previousSchool}
                  onChange={(e) => setPreviousSchool(e.target.value)}
                  placeholder="Contoh: TK Pertiwi Pamekasan"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="address">Alamat Lengkap *</Label>
                <Textarea
                  id="address"
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Jalan, RT/RW, Desa/Kelurahan"
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                Kirim Pendaftaran
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Document Info Modal */}
      <Dialog open={!!docPreview} onOpenChange={() => setDocPreview(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{docPreview?.title}</DialogTitle>
            <DialogDescription>{docPreview?.meta}</DialogDescription>
          </DialogHeader>
          <p className="text-sm text-muted-foreground leading-relaxed">{docPreview?.summary}</p>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setDocPreview(null)}>
              Tutup
            </Button>
            <Button
              onClick={() => {
                toast.success(`Mengunduh ${docPreview?.title} (Simulasi Mockup)`);
                setDocPreview(null);
              }}
            >
              Unduh Dokumen
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
    </PageGuard>
  );
};

export default PPDB;
