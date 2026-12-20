import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ClipboardCheck,
  CalendarDays,
  Trophy,
  Sparkles,
  Plus,
  Pencil,
  Trash2,
  Save,
  CheckCircle2,
  Clock,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { useSchoolMock } from "@/context/SchoolMockContext";
import {
  SCHOOL_IMAGES,
  type CalendarEventItem,
  type ExtracurricularItem,
  type OtherActivityItem,
} from "@/data/mockSchoolData";
import { SchoolImage } from "@/components/SchoolImage";
import { validateAndCompressImage } from "@/lib/imageUpload";

const EKSKUL_PRESET_IMAGES = [
  { label: "Pramuka & Kebun", value: SCHOOL_IMAGES.scouts },
  { label: "Seni & Budaya", value: SCHOOL_IMAGES.arts },
  { label: "Olimpiade & Sains", value: SCHOOL_IMAGES.olympiad },
  { label: "Pembelajaran Kelas", value: SCHOOL_IMAGES.classroom },
  { label: "Perpustakaan & Literasi", value: SCHOOL_IMAGES.library },
  { label: "Lapangan & Kampus", value: SCHOOL_IMAGES.campus },
];

type ActivityTab = "ppdb" | "kalender" | "ekskul" | "lainnya";

const VALID_TABS: ActivityTab[] = ["ppdb", "kalender", "ekskul", "lainnya"];

const CALENDAR_CATEGORY_LABELS: Record<CalendarEventItem["category"], string> = {
  kegiatan: "Kegiatan",
  ujian: "Ujian",
  libur: "Libur",
  ppdb: "PPDB",
};

const ManageActivities = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get("tab") as ActivityTab | null;
  const activeTab: ActivityTab = rawTab && VALID_TABS.includes(rawTab) ? rawTab : "ppdb";

  const {
    settings,
    ppdbSubmissions,
    academicCalendar,
    extracurriculars,
    otherActivities,
    updateSettings,
    updatePPDBSubmissionStatus,
    deletePPDBSubmission,
    updateAcademicCalendar,
    updateExtracurriculars,
    updateOtherActivities,
  } = useSchoolMock();

  // Tab 1: PPDB settings
  const [ppdbForm, setPpdbForm] = useState({
    ppdbOpen: settings.ppdbOpen,
    ppdbAcademicYear: settings.ppdbAcademicYear,
    ppdbPeriod: settings.ppdbPeriod,
    ppdbQuota: settings.ppdbQuota,
    ppdbMinAge: settings.ppdbMinAge,
    ppdbFeeLabel: settings.ppdbFeeLabel,
  });

  useEffect(() => {
    setPpdbForm({
      ppdbOpen: settings.ppdbOpen,
      ppdbAcademicYear: settings.ppdbAcademicYear,
      ppdbPeriod: settings.ppdbPeriod,
      ppdbQuota: settings.ppdbQuota,
      ppdbMinAge: settings.ppdbMinAge,
      ppdbFeeLabel: settings.ppdbFeeLabel,
    });
  }, [settings]);

  // Tab 2: Kalender Akademik
  const [semesterFilter, setSemesterFilter] = useState<string>("all");
  const [calendarDialogOpen, setCalendarDialogOpen] = useState(false);
  const [editingCalendar, setEditingCalendar] = useState<CalendarEventItem | null>(null);
  const [calendarForm, setCalendarForm] = useState<Omit<CalendarEventItem, "id">>({
    date: "",
    title: "",
    category: "kegiatan",
    semester: "Ganjil",
  });

  // Tab 3: Ekstra Kurikuler
  const [ekskulDialogOpen, setEkskulDialogOpen] = useState(false);
  const [editingEkskul, setEditingEkskul] = useState<ExtracurricularItem | null>(null);
  const [isUploadingEkskulImage, setIsUploadingEkskulImage] = useState(false);
  const ekskulImageInputRef = useRef<HTMLInputElement | null>(null);
  const [ekskulForm, setEkskulForm] = useState<Omit<ExtracurricularItem, "id">>({
    name: "",
    schedule: "",
    location: "",
    coach: "",
    targetClass: "Kelas III – VI",
    description: "",
    imageUrl: SCHOOL_IMAGES.arts,
  });

  // Tab 4: Lainnya
  const [otherDialogOpen, setOtherDialogOpen] = useState(false);
  const [editingOther, setEditingOther] = useState<OtherActivityItem | null>(null);
  const [otherForm, setOtherForm] = useState<Omit<OtherActivityItem, "id">>({
    title: "",
    category: "Program Sekolah",
    schedule: "",
    coordinator: "",
    description: "",
    status: "Aktif",
  });

  const handleTabChange = (next: string) => {
    setSearchParams({ tab: next });
  };

  // PPDB Save
  const handleSavePPDB = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      ppdbOpen: ppdbForm.ppdbOpen,
      ppdbAcademicYear: ppdbForm.ppdbAcademicYear.trim(),
      ppdbPeriod: ppdbForm.ppdbPeriod.trim(),
      ppdbQuota: ppdbForm.ppdbQuota.trim(),
      ppdbMinAge: ppdbForm.ppdbMinAge.trim(),
      ppdbFeeLabel: ppdbForm.ppdbFeeLabel.trim(),
    });
    toast.success("Pengaturan PPDB berhasil disimpan");
  };

  // Kalender Akademik CRUD
  const openAddCalendar = () => {
    setEditingCalendar(null);
    setCalendarForm({
      date: "",
      title: "",
      category: "kegiatan",
      semester: "Ganjil",
    });
    setCalendarDialogOpen(true);
  };

  const openEditCalendar = (item: CalendarEventItem) => {
    setEditingCalendar(item);
    setCalendarForm({
      date: item.date,
      title: item.title,
      category: item.category,
      semester: item.semester,
    });
    setCalendarDialogOpen(true);
  };

  const handleSaveCalendar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!calendarForm.date.trim() || !calendarForm.title.trim()) {
      toast.error("Tanggal dan nama agenda wajib diisi");
      return;
    }

    const cleaned: Omit<CalendarEventItem, "id"> = {
      date: calendarForm.date.trim(),
      title: calendarForm.title.trim(),
      category: calendarForm.category,
      semester: calendarForm.semester,
    };

    if (editingCalendar) {
      updateAcademicCalendar(
        academicCalendar.map((item) =>
          item.id === editingCalendar.id ? { ...cleaned, id: editingCalendar.id } : item
        )
      );
      toast.success("Agenda kalender akademik diperbarui");
    } else {
      updateAcademicCalendar([...academicCalendar, { ...cleaned, id: `cal-${Date.now()}` }]);
      toast.success("Agenda kalender akademik ditambahkan");
    }
    setCalendarDialogOpen(false);
  };

  const handleDeleteCalendar = (id: string) => {
    updateAcademicCalendar(academicCalendar.filter((c) => c.id !== id));
    toast.success("Agenda kalender dihapus");
  };

  const filteredCalendar = academicCalendar.filter(
    (item) => semesterFilter === "all" || item.semester === semesterFilter
  );

  // Ekstra Kurikuler CRUD
  const openAddEkskul = () => {
    setEditingEkskul(null);
    setEkskulForm({
      name: "",
      schedule: "",
      location: "",
      coach: "",
      targetClass: "Kelas III – VI",
      description: "",
      imageUrl: SCHOOL_IMAGES.arts,
    });
    setEkskulDialogOpen(true);
  };

  const openEditEkskul = (item: ExtracurricularItem) => {
    setEditingEkskul(item);
    setEkskulForm({
      name: item.name,
      schedule: item.schedule,
      location: item.location,
      coach: item.coach,
      targetClass: item.targetClass,
      description: item.description,
      imageUrl: item.imageUrl || SCHOOL_IMAGES.arts,
    });
    setEkskulDialogOpen(true);
  };

  const handleEkskulImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setIsUploadingEkskulImage(true);
      const dataUrl = await validateAndCompressImage(file, 1000);
      setEkskulForm((prev) => ({ ...prev, imageUrl: dataUrl }));
      toast.success(`Gambar "${file.name}" berhasil diunggah`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Gagal memproses gambar");
    } finally {
      setIsUploadingEkskulImage(false);
      e.target.value = "";
    }
  };

  const handleSaveEkskul = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ekskulForm.name.trim()) {
      toast.error("Nama ekstrakurikuler wajib diisi");
      return;
    }

    const cleaned: Omit<ExtracurricularItem, "id"> = {
      name: ekskulForm.name.trim(),
      schedule: ekskulForm.schedule.trim(),
      location: ekskulForm.location.trim(),
      coach: ekskulForm.coach.trim(),
      targetClass: ekskulForm.targetClass.trim(),
      description: ekskulForm.description.trim(),
      imageUrl: ekskulForm.imageUrl?.trim() || SCHOOL_IMAGES.arts,
    };

    if (editingEkskul) {
      updateExtracurriculars(
        extracurriculars.map((item) =>
          item.id === editingEkskul.id ? { ...cleaned, id: editingEkskul.id } : item
        )
      );
      toast.success("Data ekstrakurikuler diperbarui");
    } else {
      updateExtracurriculars([...extracurriculars, { ...cleaned, id: `eks-${Date.now()}` }]);
      toast.success("Ekstrakurikuler baru ditambahkan");
    }
    setEkskulDialogOpen(false);
  };

  const handleDeleteEkskul = (id: string, name: string) => {
    updateExtracurriculars(extracurriculars.filter((item) => item.id !== id));
    toast.success(`"${name}" dihapus`);
  };

  // Lainnya CRUD
  const openAddOther = () => {
    setEditingOther(null);
    setOtherForm({
      title: "",
      category: "Program Sekolah",
      schedule: "",
      coordinator: "",
      description: "",
      status: "Aktif",
    });
    setOtherDialogOpen(true);
  };

  const openEditOther = (item: OtherActivityItem) => {
    setEditingOther(item);
    setOtherForm({
      title: item.title,
      category: item.category,
      schedule: item.schedule,
      coordinator: item.coordinator,
      description: item.description,
      status: item.status,
    });
    setOtherDialogOpen(true);
  };

  const handleSaveOther = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otherForm.title.trim()) {
      toast.error("Nama kegiatan wajib diisi");
      return;
    }

    const cleaned: Omit<OtherActivityItem, "id"> = {
      title: otherForm.title.trim(),
      category: otherForm.category.trim() || "Umum",
      schedule: otherForm.schedule.trim(),
      coordinator: otherForm.coordinator.trim(),
      description: otherForm.description.trim(),
      status: otherForm.status,
    };

    if (editingOther) {
      updateOtherActivities(
        otherActivities.map((item) =>
          item.id === editingOther.id ? { ...cleaned, id: editingOther.id } : item
        )
      );
      toast.success("Data kegiatan diperbarui");
    } else {
      updateOtherActivities([...otherActivities, { ...cleaned, id: `act-${Date.now()}` }]);
      toast.success("Kegiatan baru ditambahkan");
    }
    setOtherDialogOpen(false);
  };

  const handleDeleteOther = (id: string, title: string) => {
    updateOtherActivities(otherActivities.filter((item) => item.id !== id));
    toast.success(`"${title}" dihapus`);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Pengaturan Kegiatan</h1>
          <p className="text-muted-foreground mt-1">
            Kelola informasi PPDB, kalender akademik, ekstrakurikuler, dan kegiatan sekolah lainnya
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto p-1 bg-muted/60">
            <TabsTrigger value="ppdb" className="gap-2 py-2.5">
              <ClipboardCheck className="h-4 w-4" />
              <span>PPDB</span>
            </TabsTrigger>
            <TabsTrigger value="kalender" className="gap-2 py-2.5">
              <CalendarDays className="h-4 w-4" />
              <span>Kalender Akademik</span>
            </TabsTrigger>
            <TabsTrigger value="ekskul" className="gap-2 py-2.5">
              <Trophy className="h-4 w-4" />
              <span>Ekstra Kurikuler</span>
            </TabsTrigger>
            <TabsTrigger value="lainnya" className="gap-2 py-2.5">
              <Sparkles className="h-4 w-4" />
              <span>Lainnya</span>
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: PPDB */}
          <TabsContent value="ppdb" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <Card className="lg:col-span-2 border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ClipboardCheck className="h-5 w-5 text-primary" />
                    Pengaturan PPDB
                  </CardTitle>
                  <CardDescription>
                    Mengatur banner PPDB di beranda dan halaman informasi PPDB
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSavePPDB} className="space-y-4">
                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-muted/40 border border-border">
                      <div>
                        <Label htmlFor="ppdbOpen" className="font-semibold cursor-pointer">
                          Status Pendaftaran PPDB
                        </Label>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {ppdbForm.ppdbOpen ? "Saat ini DIBUKA untuk pendaftar" : "Saat ini DITUTUP"}
                        </p>
                      </div>
                      <Switch
                        id="ppdbOpen"
                        checked={ppdbForm.ppdbOpen}
                        onCheckedChange={(checked) =>
                          setPpdbForm({ ...ppdbForm, ppdbOpen: checked })
                        }
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="ppdbYear">Tahun Ajaran</Label>
                      <Input
                        id="ppdbYear"
                        value={ppdbForm.ppdbAcademicYear}
                        onChange={(e) =>
                          setPpdbForm({ ...ppdbForm, ppdbAcademicYear: e.target.value })
                        }
                        placeholder="2026/2027"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="ppdbPeriod">Periode Pendaftaran</Label>
                      <Input
                        id="ppdbPeriod"
                        value={ppdbForm.ppdbPeriod}
                        onChange={(e) =>
                          setPpdbForm({ ...ppdbForm, ppdbPeriod: e.target.value })
                        }
                        placeholder="1 Januari – 31 Maret 2026"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="ppdbQuota">Kuota Penerimaan</Label>
                      <Input
                        id="ppdbQuota"
                        value={ppdbForm.ppdbQuota}
                        onChange={(e) =>
                          setPpdbForm({ ...ppdbForm, ppdbQuota: e.target.value })
                        }
                        placeholder="90 Siswa (3 Rombongan Belajar)"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="ppdbAge">Usia Minimal</Label>
                        <Input
                          id="ppdbAge"
                          value={ppdbForm.ppdbMinAge}
                          onChange={(e) =>
                            setPpdbForm({ ...ppdbForm, ppdbMinAge: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="ppdbFee">Biaya Pendaftaran</Label>
                        <Input
                          id="ppdbFee"
                          value={ppdbForm.ppdbFeeLabel}
                          onChange={(e) =>
                            setPpdbForm({ ...ppdbForm, ppdbFeeLabel: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <Button type="submit" className="w-full gap-2">
                      <Save className="h-4 w-4" />
                      Simpan Pengaturan PPDB
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card className="lg:col-span-3 border-border">
                <CardHeader>
                  <CardTitle>Pendaftar PPDB Masuk ({ppdbSubmissions.length})</CardTitle>
                  <CardDescription>
                    Calon siswa yang mendaftar melalui formulir online di halaman PPDB
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {ppdbSubmissions.length === 0 ? (
                    <div className="text-center py-10 border border-dashed border-border rounded-xl">
                      <p className="text-sm text-muted-foreground">
                        Belum ada pendaftaran baru masuk. Anda dapat menguji pengisian formulir di halaman PPDB.
                      </p>
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>No. Daftar</TableHead>
                          <TableHead>Calon Siswa</TableHead>
                          <TableHead>Wali &amp; Kontak</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Aksi</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {ppdbSubmissions.map((sub) => (
                          <TableRow key={sub.id}>
                            <TableCell className="font-mono text-xs tabular-nums">
                              {sub.registrationNumber}
                            </TableCell>
                            <TableCell>
                              <div className="font-medium">{sub.studentName}</div>
                              <div className="text-xs text-muted-foreground">
                                {sub.gender} · {sub.previousSchool}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="text-sm">{sub.parentName}</div>
                              <div className="text-xs text-muted-foreground tabular-nums">
                                {sub.phone}
                              </div>
                            </TableCell>
                            <TableCell>
                              <button
                                type="button"
                                onClick={() =>
                                  updatePPDBSubmissionStatus(
                                    sub.id,
                                    sub.status === "Terverifikasi"
                                      ? "Menunggu Verifikasi"
                                      : "Terverifikasi"
                                  )
                                }
                                className={`inline-flex items-center gap-1 text-xs font-semibold ${
                                  sub.status === "Terverifikasi"
                                    ? "text-secondary"
                                    : "text-amber-600"
                                }`}
                              >
                                {sub.status === "Terverifikasi" ? (
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                ) : (
                                  <Clock className="h-3.5 w-3.5" />
                                )}
                                {sub.status}
                              </button>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-destructive hover:text-destructive"
                                onClick={() => {
                                  deletePPDBSubmission(sub.id);
                                  toast.success("Data pendaftar dihapus");
                                }}
                                aria-label="Hapus pendaftar"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* TAB 2: KALENDER AKADEMIK */}
          <TabsContent value="kalender" className="space-y-6">
            <Card className="border-border">
              <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle>Kalender Akademik ({filteredCalendar.length})</CardTitle>
                  <CardDescription>
                    Daftar agenda ujian, libur, dan kegiatan sekolah yang tampil di halaman Kalender Akademik
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Select value={semesterFilter} onValueChange={setSemesterFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Semua Semester</SelectItem>
                      <SelectItem value="Ganjil">Semester Ganjil</SelectItem>
                      <SelectItem value="Genap">Semester Genap</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button onClick={openAddCalendar} className="gap-2">
                    <Plus className="h-4 w-4" />
                    Tambah Agenda
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tanggal</TableHead>
                      <TableHead>Nama Agenda / Kegiatan</TableHead>
                      <TableHead>Semester</TableHead>
                      <TableHead>Kategori</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCalendar.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium whitespace-nowrap tabular-nums">
                          {item.date}
                        </TableCell>
                        <TableCell>{item.title}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {item.semester}
                        </TableCell>
                        <TableCell>
                          <span className="text-xs font-semibold text-primary">
                            {CALENDAR_CATEGORY_LABELS[item.category]}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => openEditCalendar(item)}
                              aria-label="Edit agenda"
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteCalendar(item.id)}
                              className="text-destructive hover:text-destructive"
                              aria-label="Hapus agenda"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 3: EKSTRA KURIKULER */}
          <TabsContent value="ekskul" className="space-y-6">
            <Card className="border-border">
              <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle>Ekstra Kurikuler ({extracurriculars.length})</CardTitle>
                  <CardDescription>
                    Daftar kegiatan ekstrakurikuler yang tampil di halaman detail program Ekstrakurikuler
                  </CardDescription>
                </div>
                <Button onClick={openAddEkskul} className="gap-2">
                  <Plus className="h-4 w-4" />
                  Tambah Ekskul
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nama Ekstrakurikuler</TableHead>
                      <TableHead>Jadwal</TableHead>
                      <TableHead>Pembina</TableHead>
                      <TableHead>Sasaran</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {extracurriculars.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-14 h-10 rounded-md overflow-hidden border border-border bg-muted shrink-0">
                              <SchoolImage
                                src={item.imageUrl || SCHOOL_IMAGES.arts}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium truncate">{item.name}</div>
                              <div className="text-xs text-muted-foreground line-clamp-1">
                                {item.location}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm tabular-nums">{item.schedule}</TableCell>
                        <TableCell className="text-sm">{item.coach}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {item.targetClass}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => openEditEkskul(item)}
                              aria-label="Edit ekskul"
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteEkskul(item.id, item.name)}
                              className="text-destructive hover:text-destructive"
                              aria-label="Hapus ekskul"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 4: LAINNYA */}
          <TabsContent value="lainnya" className="space-y-6">
            <Card className="border-border">
              <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle>Kegiatan Sekolah Lainnya ({otherActivities.length})</CardTitle>
                  <CardDescription>
                    Program pembiasaan, gelar karya P5, pesantren kilat, dan agenda non-ekskul lainnya
                  </CardDescription>
                </div>
                <Button onClick={openAddOther} className="gap-2">
                  <Plus className="h-4 w-4" />
                  Tambah Kegiatan
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nama Kegiatan</TableHead>
                      <TableHead>Kategori</TableHead>
                      <TableHead>Jadwal</TableHead>
                      <TableHead>Penanggung Jawab</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {otherActivities.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div className="font-medium">{item.title}</div>
                          <div className="text-xs text-muted-foreground line-clamp-1">
                            {item.description}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{item.category}</TableCell>
                        <TableCell className="text-sm tabular-nums">{item.schedule}</TableCell>
                        <TableCell className="text-sm">{item.coordinator}</TableCell>
                        <TableCell>
                          <span
                            className={`text-xs font-semibold ${
                              item.status === "Aktif"
                                ? "text-secondary"
                                : item.status === "Terjadwal"
                                ? "text-primary"
                                : "text-muted-foreground"
                            }`}
                          >
                            {item.status}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => openEditOther(item)}
                              aria-label="Edit kegiatan"
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteOther(item.id, item.title)}
                              className="text-destructive hover:text-destructive"
                              aria-label="Hapus kegiatan"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Modal Kalender Akademik */}
      <Dialog open={calendarDialogOpen} onOpenChange={setCalendarDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingCalendar ? "Edit Agenda Kalender" : "Tambah Agenda Kalender"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveCalendar} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="calDate">Tanggal / Rentang Tanggal *</Label>
              <Input
                id="calDate"
                value={calendarForm.date}
                onChange={(e) => setCalendarForm({ ...calendarForm, date: e.target.value })}
                placeholder="Contoh: 21 – 25 September 2026"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="calTitle">Nama Kegiatan *</Label>
              <Input
                id="calTitle"
                value={calendarForm.title}
                onChange={(e) => setCalendarForm({ ...calendarForm, title: e.target.value })}
                placeholder="Contoh: Penilaian Tengah Semester Ganjil"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="calSem">Semester</Label>
                <Select
                  value={calendarForm.semester}
                  onValueChange={(val) =>
                    setCalendarForm({
                      ...calendarForm,
                      semester: val as CalendarEventItem["semester"],
                    })
                  }
                >
                  <SelectTrigger id="calSem">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Ganjil">Ganjil</SelectItem>
                    <SelectItem value="Genap">Genap</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="calCat">Kategori</Label>
                <Select
                  value={calendarForm.category}
                  onValueChange={(val) =>
                    setCalendarForm({
                      ...calendarForm,
                      category: val as CalendarEventItem["category"],
                    })
                  }
                >
                  <SelectTrigger id="calCat">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kegiatan">Kegiatan</SelectItem>
                    <SelectItem value="ujian">Ujian</SelectItem>
                    <SelectItem value="libur">Libur</SelectItem>
                    <SelectItem value="ppdb">PPDB</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setCalendarDialogOpen(false)}>
                Batal
              </Button>
              <Button type="submit">Simpan</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modal Ekstra Kurikuler */}
      <Dialog open={ekskulDialogOpen} onOpenChange={setEkskulDialogOpen}>
        <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingEkskul ? "Edit Ekstrakurikuler" : "Tambah Ekstrakurikuler"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveEkskul} className="space-y-4">
            <div className="space-y-2 p-3.5 rounded-xl border border-border bg-muted/30">
              <Label>Featured Image</Label>
              <div className="aspect-[16/9] rounded-lg overflow-hidden border border-border bg-muted">
                <SchoolImage
                  src={ekskulForm.imageUrl || SCHOOL_IMAGES.arts}
                  alt="Pratinjau gambar ekstrakurikuler"
                  className="w-full h-full object-cover"
                />
              </div>
              <input
                ref={ekskulImageInputRef}
                type="file"
                accept="image/*"
                onChange={handleEkskulImageUpload}
                className="hidden"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="gap-2"
                  disabled={isUploadingEkskulImage}
                  onClick={() => ekskulImageInputRef.current?.click()}
                >
                  <Upload className="h-4 w-4" />
                  {isUploadingEkskulImage ? "Mengunggah..." : "Upload Gambar"}
                </Button>
                <Select
                  value={
                    EKSKUL_PRESET_IMAGES.some((p) => p.value === ekskulForm.imageUrl)
                      ? ekskulForm.imageUrl
                      : ""
                  }
                  onValueChange={(val) => setEkskulForm((prev) => ({ ...prev, imageUrl: val }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih foto bawaan..." />
                  </SelectTrigger>
                  <SelectContent>
                    {EKSKUL_PRESET_IMAGES.map((img) => (
                      <SelectItem key={img.value} value={img.value}>
                        {img.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Input
                value={ekskulForm.imageUrl?.startsWith("data:") ? "" : ekskulForm.imageUrl || ""}
                onChange={(e) => setEkskulForm((prev) => ({ ...prev, imageUrl: e.target.value }))}
                placeholder="Atau tempel URL gambar https://..."
                className="text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="eksName">Nama Ekstrakurikuler *</Label>
              <Input
                id="eksName"
                value={ekskulForm.name}
                onChange={(e) => setEkskulForm({ ...ekskulForm, name: e.target.value })}
                placeholder="Contoh: Pramuka Siaga & Penggalang"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="eksSchedule">Jadwal Latihan</Label>
                <Input
                  id="eksSchedule"
                  value={ekskulForm.schedule}
                  onChange={(e) => setEkskulForm({ ...ekskulForm, schedule: e.target.value })}
                  placeholder="Jumat, 13:30 – 15:00 WIB"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="eksTarget">Sasaran Kelas</Label>
                <Input
                  id="eksTarget"
                  value={ekskulForm.targetClass}
                  onChange={(e) => setEkskulForm({ ...ekskulForm, targetClass: e.target.value })}
                  placeholder="Kelas III – VI"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="eksCoach">Pembina</Label>
                <Input
                  id="eksCoach"
                  value={ekskulForm.coach}
                  onChange={(e) => setEkskulForm({ ...ekskulForm, coach: e.target.value })}
                  placeholder="Nama pembina"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="eksLocation">Lokasi</Label>
                <Input
                  id="eksLocation"
                  value={ekskulForm.location}
                  onChange={(e) => setEkskulForm({ ...ekskulForm, location: e.target.value })}
                  placeholder="Lapangan / Ruang Seni"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="eksDesc">Deskripsi Kegiatan</Label>
              <Textarea
                id="eksDesc"
                rows={3}
                value={ekskulForm.description}
                onChange={(e) => setEkskulForm({ ...ekskulForm, description: e.target.value })}
                placeholder="Ringkasan materi dan tujuan ekstrakurikuler..."
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setEkskulDialogOpen(false)}>
                Batal
              </Button>
              <Button type="submit">Simpan</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modal Kegiatan Lainnya */}
      <Dialog open={otherDialogOpen} onOpenChange={setOtherDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingOther ? "Edit Kegiatan Sekolah" : "Tambah Kegiatan Sekolah"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveOther} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="othTitle">Nama Kegiatan *</Label>
              <Input
                id="othTitle"
                value={otherForm.title}
                onChange={(e) => setOtherForm({ ...otherForm, title: e.target.value })}
                placeholder="Contoh: Gelar Karya Proyek P5"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="othCat">Kategori</Label>
                <Input
                  id="othCat"
                  value={otherForm.category}
                  onChange={(e) => setOtherForm({ ...otherForm, category: e.target.value })}
                  placeholder="Literasi / Adiwiyata / P5"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="othStatus">Status</Label>
                <Select
                  value={otherForm.status}
                  onValueChange={(val) =>
                    setOtherForm({ ...otherForm, status: val as OtherActivityItem["status"] })
                  }
                >
                  <SelectTrigger id="othStatus">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Aktif">Aktif</SelectItem>
                    <SelectItem value="Terjadwal">Terjadwal</SelectItem>
                    <SelectItem value="Selesai">Selesai</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="othSched">Jadwal Pelaksanaan</Label>
                <Input
                  id="othSched"
                  value={otherForm.schedule}
                  onChange={(e) => setOtherForm({ ...otherForm, schedule: e.target.value })}
                  placeholder="Setiap Jumat pagi"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="othCoord">Koordinator</Label>
                <Input
                  id="othCoord"
                  value={otherForm.coordinator}
                  onChange={(e) => setOtherForm({ ...otherForm, coordinator: e.target.value })}
                  placeholder="Nama guru koordinator"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="othDesc">Deskripsi Singkat</Label>
              <Textarea
                id="othDesc"
                rows={3}
                value={otherForm.description}
                onChange={(e) => setOtherForm({ ...otherForm, description: e.target.value })}
                placeholder="Tujuan dan pelaksanaan kegiatan..."
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setOtherDialogOpen(false)}>
                Batal
              </Button>
              <Button type="submit">Simpan</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default ManageActivities;
