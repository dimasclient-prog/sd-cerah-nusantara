import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  Building2,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  UserCheck,
  School,
  Plus,
  Pencil,
  Trash2,
  RotateCcw,
  Save,
  Share2,
  Instagram,
  Facebook,
  Youtube,
  MessageCircle,
  Globe,
  Image as ImageIcon,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { useSchoolMock } from "@/context/SchoolMockContext";
import type { FacilityItem, StaffRecord, StudentGradeStat } from "@/data/mockSchoolData";
import { validateAndCompressImage } from "@/lib/imageUpload";
import { SchoolLogo } from "@/components/SchoolLogo";

const LOGO_PRESETS = [
  {
    id: "perisai",
    label: "Perisai Nusantara",
    url: `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#0f766e"/></linearGradient></defs><path d="M32 4L56 13v17c0 15.2-10.2 26.8-24 30C18.2 56.8 8 45.2 8 30V13L32 4z" fill="url(#g1)"/><path d="M32 10l18 6.8V30c0 11.7-7.7 21.1-18 24-10.3-2.9-18-12.3-18-24V16.8L32 10z" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/><path d="M21 26l11-5 11 5-11 5-11-5zm3 4.2v7.3c0 2.5 3.6 4.5 8 4.5s8-2 8-4.5v-7.3l-8 3.6-8-3.6z" fill="#ffffff"/></svg>`
    )}`,
  },
  {
    id: "lencana",
    label: "Lencana Buku",
    url: `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#0f766e"/><circle cx="32" cy="32" r="23" fill="none" stroke="#fef08a" stroke-width="2"/><path d="M18 23c5 0 10 1.6 14 4.2C36 24.6 41 23 46 23v18c-5 0-10 1.4-14 4-4-2.6-9-4-14-4V23z" fill="#ffffff"/><path d="M32 27.2V45" stroke="#0f766e" stroke-width="2"/><circle cx="32" cy="17" r="3" fill="#fef08a"/></svg>`
    )}`,
  },
  {
    id: "bintang",
    label: "Tunas Prestasi",
    url: `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="52" rx="14" fill="#1e3a8a"/><path d="M32 14l4.8 9.8 10.8 1.6-7.8 7.6 1.8 10.8L32 38.7l-9.6 5.1 1.8-10.8-7.8-7.6 10.8-1.6L32 14z" fill="#facc15"/></svg>`
    )}`,
  },
];

type SchoolTab = "kontak" | "siswa" | "sdm" | "sarpras";

const VALID_TABS: SchoolTab[] = ["kontak", "siswa", "sdm", "sarpras"];

const STAFF_GROUP_LABELS: Record<StaffRecord["group"], string> = {
  kepala: "Kepala Sekolah",
  guru_kelas: "Guru Kelas",
  guru_mapel: "Guru Mata Pelajaran",
  tendik: "Tenaga Kependidikan",
};

const ManageSchoolData = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get("tab") as SchoolTab | null;
  const activeTab: SchoolTab = rawTab && VALID_TABS.includes(rawTab) ? rawTab : "kontak";

  const {
    settings,
    studentStats,
    staffMembers,
    facilities,
    updateSettings,
    updateStudentStats,
    updateStaffMembers,
    updateFacilities,
    resetDemoData,
  } = useSchoolMock();

  // Tab 1: Kontak & Identitas
  const [contactForm, setContactForm] = useState(settings);
  const logoFileInputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    setContactForm(settings);
  }, [settings]);

  // Tab 2: Jumlah Siswa
  const [gradeDrafts, setGradeDrafts] = useState<StudentGradeStat[]>(studentStats);
  useEffect(() => {
    setGradeDrafts(studentStats);
  }, [studentStats]);

  // Tab 3: SDM & Tenaga Pendidik
  const [staffFilter, setStaffFilter] = useState<string>("all");
  const [staffSearch, setStaffSearch] = useState("");
  const [staffDialogOpen, setStaffDialogOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffRecord | null>(null);
  const [staffForm, setStaffForm] = useState<Omit<StaffRecord, "id">>({
    name: "",
    position: "",
    group: "guru_kelas",
    pendidikan: "S1 PGSD",
    mapel: "",
    nip: "",
  });

  // Tab 4: Sarana Prasarana
  const [facilityDialogOpen, setFacilityDialogOpen] = useState(false);
  const [editingFacility, setEditingFacility] = useState<FacilityItem | null>(null);
  const [facilityForm, setFacilityForm] = useState<Omit<FacilityItem, "id">>({
    name: "",
    quantity: 1,
    unit: "Ruang",
    condition: "Baik",
    description: "",
  });

  const handleTabChange = (next: string) => {
    setSearchParams({ tab: next });
  };

  // Save Kontak & Identitas
  const handleSaveIdentity = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      schoolName: contactForm.schoolName.trim(),
      shortName: contactForm.schoolName.trim(),
      tagline: contactForm.tagline.trim(),
      description: contactForm.description.trim(),
      npsn: contactForm.npsn.trim(),
      accreditation: contactForm.accreditation.trim(),
      achievementsCount: contactForm.achievementsCount.trim(),
    });
    toast.success("Identitas sekolah berhasil disimpan");
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      email: contactForm.email.trim(),
      phone: contactForm.phone.trim(),
      address: contactForm.address.trim(),
      operatingHours: contactForm.operatingHours.trim(),
    });
    toast.success("Informasi kontak sekolah berhasil disimpan");
  };

  const normalizeSocialUrl = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^(javascript|data|vbscript):/i.test(trimmed)) return "";
    return `https://${trimmed}`;
  };

  const handleSaveSocial = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = {
      instagramUrl: normalizeSocialUrl(contactForm.instagramUrl),
      facebookUrl: normalizeSocialUrl(contactForm.facebookUrl),
      youtubeUrl: normalizeSocialUrl(contactForm.youtubeUrl),
      tiktokUrl: normalizeSocialUrl(contactForm.tiktokUrl),
      whatsappUrl: normalizeSocialUrl(contactForm.whatsappUrl),
    };
    setContactForm((prev) => ({ ...prev, ...normalized }));
    updateSettings(normalized);
    toast.success("Pengaturan media sosial sekolah berhasil disimpan");
  };

  const handleUploadLogoFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const dataUrl = await validateAndCompressImage(file, 512);
      setContactForm((prev) => ({ ...prev, logoUrl: dataUrl }));
      updateSettings({ logoUrl: dataUrl });
      toast.success("Logo sekolah berhasil diunggah dan diterapkan");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Gagal mengunggah logo");
    }
  };

  const handleSelectLogoPreset = (presetUrl: string, label: string) => {
    setContactForm((prev) => ({ ...prev, logoUrl: presetUrl }));
    updateSettings({ logoUrl: presetUrl });
    toast.success(`Logo "${label}" diterapkan`);
  };

  const handleResetLogo = () => {
    setContactForm((prev) => ({ ...prev, logoUrl: "" }));
    updateSettings({ logoUrl: "" });
    toast.success("Logo dikembalikan ke ikon default sekolah");
  };

  const handleSaveLogo = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = contactForm.logoUrl.trim();
    if (
      trimmed &&
      !trimmed.startsWith("data:image/") &&
      !trimmed.startsWith("/") &&
      !/^https?:\/\//i.test(trimmed)
    ) {
      toast.error("URL logo harus diawali http://, https://, atau /");
      return;
    }
    setContactForm((prev) => ({ ...prev, logoUrl: trimmed }));
    updateSettings({ logoUrl: trimmed });
    toast.success("Pengaturan logo sekolah berhasil disimpan");
  };

  // Save Jumlah Siswa
  const updateGradeField = (
    id: string,
    field: "rombel" | "maleCount" | "femaleCount",
    raw: string
  ) => {
    const num = Math.max(0, Number.parseInt(raw, 10) || 0);
    setGradeDrafts((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: num } : row))
    );
  };

  const handleSaveStudents = () => {
    updateStudentStats(gradeDrafts);
    toast.success("Data jumlah siswa berhasil disimpan");
  };

  const totalMale = gradeDrafts.reduce((sum, g) => sum + g.maleCount, 0);
  const totalFemale = gradeDrafts.reduce((sum, g) => sum + g.femaleCount, 0);
  const totalStudents = totalMale + totalFemale;
  const totalRombel = gradeDrafts.reduce((sum, g) => sum + g.rombel, 0);

  // SDM CRUD
  const openAddStaff = () => {
    setEditingStaff(null);
    setStaffForm({
      name: "",
      position: "",
      group: "guru_kelas",
      pendidikan: "S1 PGSD",
      mapel: "",
      nip: "",
    });
    setStaffDialogOpen(true);
  };

  const openEditStaff = (member: StaffRecord) => {
    setEditingStaff(member);
    setStaffForm({
      name: member.name,
      position: member.position,
      group: member.group,
      pendidikan: member.pendidikan,
      mapel: member.mapel || "",
      nip: member.nip || "",
    });
    setStaffDialogOpen(true);
  };

  const handleSaveStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffForm.name.trim() || !staffForm.position.trim()) {
      toast.error("Nama dan jabatan wajib diisi");
      return;
    }

    const cleaned: Omit<StaffRecord, "id"> = {
      name: staffForm.name.trim(),
      position: staffForm.position.trim(),
      group: staffForm.group,
      pendidikan: staffForm.pendidikan.trim() || "S1",
      mapel: staffForm.mapel?.trim() || undefined,
      nip: staffForm.nip?.trim() || undefined,
    };

    if (editingStaff) {
      updateStaffMembers(
        staffMembers.map((s) => (s.id === editingStaff.id ? { ...cleaned, id: editingStaff.id } : s))
      );
      toast.success("Data SDM berhasil diperbarui");
    } else {
      updateStaffMembers([...staffMembers, { ...cleaned, id: `stf-${Date.now()}` }]);
      toast.success("SDM baru berhasil ditambahkan");
    }
    setStaffDialogOpen(false);
  };

  const handleDeleteStaff = (id: string, name: string) => {
    updateStaffMembers(staffMembers.filter((s) => s.id !== id));
    toast.success(`"${name}" dihapus dari daftar SDM`);
  };

  const filteredStaff = staffMembers.filter((s) => {
    const matchesGroup = staffFilter === "all" || s.group === staffFilter;
    const matchesQuery =
      s.name.toLowerCase().includes(staffSearch.toLowerCase()) ||
      s.position.toLowerCase().includes(staffSearch.toLowerCase());
    return matchesGroup && matchesQuery;
  });

  // Sarana Prasarana CRUD
  const openAddFacility = () => {
    setEditingFacility(null);
    setFacilityForm({
      name: "",
      quantity: 1,
      unit: "Ruang",
      condition: "Baik",
      description: "",
    });
    setFacilityDialogOpen(true);
  };

  const openEditFacility = (item: FacilityItem) => {
    setEditingFacility(item);
    setFacilityForm({
      name: item.name,
      quantity: item.quantity,
      unit: item.unit,
      condition: item.condition,
      description: item.description,
    });
    setFacilityDialogOpen(true);
  };

  const handleSaveFacility = (e: React.FormEvent) => {
    e.preventDefault();
    if (!facilityForm.name.trim()) {
      toast.error("Nama sarana/prasarana wajib diisi");
      return;
    }

    const cleaned: Omit<FacilityItem, "id"> = {
      name: facilityForm.name.trim(),
      quantity: Math.max(1, facilityForm.quantity || 1),
      unit: facilityForm.unit.trim() || "Unit",
      condition: facilityForm.condition,
      description: facilityForm.description.trim(),
    };

    if (editingFacility) {
      updateFacilities(
        facilities.map((f) =>
          f.id === editingFacility.id ? { ...cleaned, id: editingFacility.id } : f
        )
      );
      toast.success("Data sarana prasarana diperbarui");
    } else {
      updateFacilities([...facilities, { ...cleaned, id: `fac-${Date.now()}` }]);
      toast.success("Sarana prasarana ditambahkan");
    }
    setFacilityDialogOpen(false);
  };

  const handleDeleteFacility = (id: string, name: string) => {
    updateFacilities(facilities.filter((f) => f.id !== id));
    toast.success(`"${name}" dihapus`);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Data Sekolah</h1>
            <p className="text-muted-foreground mt-1">
              Pengaturan kontak, jumlah siswa, SDM &amp; tenaga pendidik, serta sarana prasarana
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              resetDemoData();
              toast.success("Seluruh data mockup dikembalikan ke setelan awal");
            }}
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Data Mockup
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto p-1 bg-muted/60">
            <TabsTrigger value="kontak" className="gap-2 py-2.5">
              <Phone className="h-4 w-4" />
              <span>Kontak</span>
            </TabsTrigger>
            <TabsTrigger value="siswa" className="gap-2 py-2.5">
              <GraduationCap className="h-4 w-4" />
              <span>Jumlah Siswa</span>
            </TabsTrigger>
            <TabsTrigger value="sdm" className="gap-2 py-2.5">
              <UserCheck className="h-4 w-4" />
              <span>SDM &amp; Pendidik</span>
            </TabsTrigger>
            <TabsTrigger value="sarpras" className="gap-2 py-2.5">
              <School className="h-4 w-4" />
              <span>Sarana Prasarana</span>
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: KONTAK & IDENTITAS SEKOLAH */}
          <TabsContent value="kontak" className="space-y-6">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5 text-primary" />
                  Logo Sekolah
                </CardTitle>
                <CardDescription>
                  Ditampilkan di header navigasi, footer website, halaman login, dan sidebar admin. Format yang disarankan: PNG transparan atau rasio 1:1.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveLogo} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 space-y-3">
                    <Label className="text-xs uppercase tracking-wider text-muted-foreground">
                      Pratinjau Tampilan
                    </Label>
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <SchoolLogo
                            src={contactForm.logoUrl}
                            alt={contactForm.schoolName || "Logo Sekolah"}
                            size="sm"
                          />
                          <span className="font-bold text-sm text-foreground truncate">
                            {contactForm.shortName || "SD Cerah Nusantara"}
                          </span>
                        </div>
                        <span className="text-[11px] text-muted-foreground shrink-0">Header</span>
                      </div>

                      <div className="flex items-center justify-between gap-3 rounded-lg bg-foreground text-background px-4 py-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <SchoolLogo
                            src={contactForm.logoUrl}
                            alt={contactForm.schoolName || "Logo Sekolah"}
                            size="md"
                            darkSurface
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-sm leading-tight truncate">
                              {contactForm.schoolName || "SD Cerah Nusantara"}
                            </p>
                            <p className="text-[11px] text-background/70">
                              NPSN {contactForm.npsn}
                            </p>
                          </div>
                        </div>
                        <span className="text-[11px] text-background/70 shrink-0">Footer</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div className="space-y-2">
                      <Label>Unggah File Logo atau Pilih Lencana</Label>
                      <input
                        ref={logoFileInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/gif"
                        onChange={handleUploadLogoFile}
                        className="hidden"
                      />
                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => logoFileInputRef.current?.click()}
                          className="gap-2"
                        >
                          <Upload className="h-4 w-4" />
                          Unggah Logo
                        </Button>
                        {LOGO_PRESETS.map((preset) => (
                          <Button
                            key={preset.id}
                            type="button"
                            variant={contactForm.logoUrl === preset.url ? "secondary" : "outline"}
                            size="sm"
                            onClick={() => handleSelectLogoPreset(preset.url, preset.label)}
                            className="gap-2"
                          >
                            <img
                              src={preset.url}
                              alt={preset.label}
                              className="w-4 h-4 object-contain"
                            />
                            <span>{preset.label}</span>
                          </Button>
                        ))}
                        {contactForm.logoUrl && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={handleResetLogo}
                            className="gap-1.5 text-muted-foreground hover:text-destructive"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Ikon Default
                          </Button>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="logoUrl">URL Gambar Logo (Opsional)</Label>
                      <Input
                        id="logoUrl"
                        value={
                          contactForm.logoUrl.startsWith("data:image/")
                            ? ""
                            : contactForm.logoUrl
                        }
                        onChange={(e) =>
                          setContactForm({ ...contactForm, logoUrl: e.target.value })
                        }
                        placeholder={
                          contactForm.logoUrl.startsWith("data:image/")
                            ? "Logo tersimpan dari unggahan / lencana preset (tempel URL untuk mengganti)"
                            : "https://contoh.sch.id/logo-sekolah.png"
                        }
                      />
                    </div>

                    <div className="flex justify-end">
                      <Button type="submit" className="gap-2">
                        <Save className="h-4 w-4" />
                        Simpan Pengaturan Logo
                      </Button>
                    </div>
                  </div>
                </form>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    Identitas Pokok Sekolah
                  </CardTitle>
                  <CardDescription>
                    Tampil di header, beranda, dan halaman profil sekolah
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSaveIdentity} className="space-y-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="schoolName">Nama Sekolah</Label>
                      <Input
                        id="schoolName"
                        value={contactForm.schoolName}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            schoolName: e.target.value,
                            shortName: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="tagline">Tagline / Semboyan</Label>
                      <Input
                        id="tagline"
                        value={contactForm.tagline}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, tagline: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="description">Deskripsi Singkat</Label>
                      <Textarea
                        id="description"
                        rows={3}
                        value={contactForm.description}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, description: e.target.value })
                        }
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="npsn">NPSN</Label>
                        <Input
                          id="npsn"
                          value={contactForm.npsn}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, npsn: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="accreditation">Akreditasi</Label>
                        <Input
                          id="accreditation"
                          value={contactForm.accreditation}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, accreditation: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="achievementsCount">Total Prestasi</Label>
                        <Input
                          id="achievementsCount"
                          value={contactForm.achievementsCount}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, achievementsCount: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <Button type="submit" className="w-full gap-2">
                      <Save className="h-4 w-4" />
                      Simpan Identitas Sekolah
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-secondary" />
                    Kontak &amp; Alamat Resmi
                  </CardTitle>
                  <CardDescription>
                    Ditampilkan di halaman Kontak dan Footer website
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSaveContact} className="space-y-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="email">Email Resmi</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          className="pl-10"
                          value={contactForm.email}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, email: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="phone">Telepon</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          className="pl-10"
                          value={contactForm.phone}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, phone: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="address">Alamat Lengkap</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Textarea
                          id="address"
                          rows={3}
                          className="pl-10"
                          value={contactForm.address}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, address: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="hours">Jam Layanan Tata Usaha</Label>
                      <Input
                        id="hours"
                        value={contactForm.operatingHours}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, operatingHours: e.target.value })
                        }
                      />
                    </div>
                    <Button type="submit" className="w-full gap-2">
                      <Save className="h-4 w-4" />
                      Simpan Informasi Kontak
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Share2 className="h-5 w-5 text-primary" />
                  Media Sosial Sekolah
                </CardTitle>
                <CardDescription>
                  Tautan akun media sosial resmi yang tampil di halaman Kontak dan Footer website. Kosongkan kolom jika platform tidak digunakan.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveSocial} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="instagramUrl">Instagram</Label>
                      <div className="relative">
                        <Instagram className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="instagramUrl"
                          className="pl-10"
                          value={contactForm.instagramUrl}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, instagramUrl: e.target.value })
                          }
                          placeholder="https://instagram.com/sdcerahnusantara"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="facebookUrl">Facebook</Label>
                      <div className="relative">
                        <Facebook className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="facebookUrl"
                          className="pl-10"
                          value={contactForm.facebookUrl}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, facebookUrl: e.target.value })
                          }
                          placeholder="https://facebook.com/sdcerahnusantara"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="youtubeUrl">YouTube</Label>
                      <div className="relative">
                        <Youtube className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="youtubeUrl"
                          className="pl-10"
                          value={contactForm.youtubeUrl}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, youtubeUrl: e.target.value })
                          }
                          placeholder="https://youtube.com/@sdcerahnusantara"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="tiktokUrl">TikTok</Label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="tiktokUrl"
                          className="pl-10"
                          value={contactForm.tiktokUrl}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, tiktokUrl: e.target.value })
                          }
                          placeholder="https://tiktok.com/@sdcerahnusantara"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="whatsappUrl">WhatsApp Resmi</Label>
                      <div className="relative">
                        <MessageCircle className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="whatsappUrl"
                          className="pl-10"
                          value={contactForm.whatsappUrl}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, whatsappUrl: e.target.value })
                          }
                          placeholder="https://wa.me/6281234567890"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <Button type="submit" className="gap-2">
                      <Save className="h-4 w-4" />
                      Simpan Media Sosial
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 2: JUMLAH SISWA */}
          <TabsContent value="siswa" className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-border">
                <CardContent className="pt-5">
                  <p className="text-xs text-muted-foreground">Total Siswa Aktif</p>
                  <p className="text-3xl font-bold text-primary tabular-nums mt-1">
                    {totalStudents}
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="pt-5">
                  <p className="text-xs text-muted-foreground">Siswa Laki-laki</p>
                  <p className="text-3xl font-bold text-foreground tabular-nums mt-1">
                    {totalMale}
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="pt-5">
                  <p className="text-xs text-muted-foreground">Siswa Perempuan</p>
                  <p className="text-3xl font-bold text-foreground tabular-nums mt-1">
                    {totalFemale}
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="pt-5">
                  <p className="text-xs text-muted-foreground">Total Rombongan Belajar</p>
                  <p className="text-3xl font-bold text-secondary tabular-nums mt-1">
                    {totalRombel}
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="border-border">
              <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle>Rincian Jumlah Siswa per Tingkat</CardTitle>
                  <CardDescription>
                    Total siswa otomatis memperbarui statistik di halaman beranda website
                  </CardDescription>
                </div>
                <Button onClick={handleSaveStudents} className="gap-2">
                  <Save className="h-4 w-4" />
                  Simpan Data Siswa
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tingkat Kelas</TableHead>
                      <TableHead className="w-32">Jumlah Rombel</TableHead>
                      <TableHead className="w-36">Siswa Putra</TableHead>
                      <TableHead className="w-36">Siswa Putri</TableHead>
                      <TableHead className="text-right">Total Kelas</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {gradeDrafts.map((row) => (
                      <TableRow key={row.id}>
                        <TableCell className="font-semibold">{row.grade}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min={1}
                            value={row.rombel}
                            onChange={(e) => updateGradeField(row.id, "rombel", e.target.value)}
                            className="h-9 tabular-nums"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min={0}
                            value={row.maleCount}
                            onChange={(e) => updateGradeField(row.id, "maleCount", e.target.value)}
                            className="h-9 tabular-nums"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min={0}
                            value={row.femaleCount}
                            onChange={(e) =>
                              updateGradeField(row.id, "femaleCount", e.target.value)
                            }
                            className="h-9 tabular-nums"
                          />
                        </TableCell>
                        <TableCell className="text-right font-bold tabular-nums">
                          {row.maleCount + row.femaleCount} siswa
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 3: SDM & TENAGA PENDIDIK */}
          <TabsContent value="sdm" className="space-y-6">
            <Card className="border-border">
              <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle>SDM &amp; Tenaga Pendidik ({filteredStaff.length})</CardTitle>
                  <CardDescription>
                    Data guru dan staf yang tampil di halaman Guru &amp; Staff serta statistik beranda
                  </CardDescription>
                </div>
                <Button onClick={openAddStaff} className="gap-2">
                  <Plus className="h-4 w-4" />
                  Tambah SDM
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    placeholder="Cari nama atau jabatan..."
                    value={staffSearch}
                    onChange={(e) => setStaffSearch(e.target.value)}
                    className="sm:max-w-xs"
                  />
                  <Select value={staffFilter} onValueChange={setStaffFilter}>
                    <SelectTrigger className="sm:w-56">
                      <SelectValue placeholder="Filter kelompok" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Semua Kelompok</SelectItem>
                      <SelectItem value="kepala">Kepala Sekolah</SelectItem>
                      <SelectItem value="guru_kelas">Guru Kelas</SelectItem>
                      <SelectItem value="guru_mapel">Guru Mata Pelajaran</SelectItem>
                      <SelectItem value="tendik">Tenaga Kependidikan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nama Lengkap</TableHead>
                      <TableHead>Jabatan</TableHead>
                      <TableHead>Kelompok</TableHead>
                      <TableHead>Pendidikan</TableHead>
                      <TableHead>NIP</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStaff.map((member) => (
                      <TableRow key={member.id}>
                        <TableCell className="font-medium">{member.name}</TableCell>
                        <TableCell>{member.position}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {STAFF_GROUP_LABELS[member.group]}
                        </TableCell>
                        <TableCell className="text-sm">{member.pendidikan}</TableCell>
                        <TableCell className="font-mono text-xs text-muted-foreground tabular-nums">
                          {member.nip || "-"}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => openEditStaff(member)}
                              aria-label="Edit SDM"
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteStaff(member.id, member.name)}
                              className="text-destructive hover:text-destructive"
                              aria-label="Hapus SDM"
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

          {/* TAB 4: SARANA PRASARANA */}
          <TabsContent value="sarpras" className="space-y-6">
            <Card className="border-border">
              <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle>Sarana &amp; Prasarana Sekolah ({facilities.length})</CardTitle>
                  <CardDescription>
                    Kelola ruang belajar, perpustakaan, laboratorium, dan fasilitas penunjang
                  </CardDescription>
                </div>
                <Button onClick={openAddFacility} className="gap-2">
                  <Plus className="h-4 w-4" />
                  Tambah Fasilitas
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nama Sarana / Prasarana</TableHead>
                      <TableHead>Jumlah</TableHead>
                      <TableHead>Kondisi</TableHead>
                      <TableHead>Keterangan</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {facilities.map((fac) => (
                      <TableRow key={fac.id}>
                        <TableCell className="font-medium">{fac.name}</TableCell>
                        <TableCell className="tabular-nums">
                          {fac.quantity} {fac.unit}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`text-xs font-semibold ${
                              fac.condition === "Baik"
                                ? "text-secondary"
                                : fac.condition === "Cukup"
                                ? "text-amber-600"
                                : "text-destructive"
                            }`}
                          >
                            {fac.condition}
                          </span>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground max-w-md truncate">
                          {fac.description || "-"}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => openEditFacility(fac)}
                              aria-label="Edit fasilitas"
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteFacility(fac.id, fac.name)}
                              className="text-destructive hover:text-destructive"
                              aria-label="Hapus fasilitas"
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

      {/* Modal Tambah/Edit SDM */}
      <Dialog open={staffDialogOpen} onOpenChange={setStaffDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingStaff ? "Edit Data SDM" : "Tambah SDM / Pendidik"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveStaff} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="staffName">Nama Lengkap &amp; Gelar *</Label>
              <Input
                id="staffName"
                value={staffForm.name}
                onChange={(e) => setStaffForm({ ...staffForm, name: e.target.value })}
                placeholder="Contoh: Siti Rahayu, S.Pd."
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="staffGroup">Kelompok</Label>
                <Select
                  value={staffForm.group}
                  onValueChange={(val) =>
                    setStaffForm({ ...staffForm, group: val as StaffRecord["group"] })
                  }
                >
                  <SelectTrigger id="staffGroup">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kepala">Kepala Sekolah</SelectItem>
                    <SelectItem value="guru_kelas">Guru Kelas</SelectItem>
                    <SelectItem value="guru_mapel">Guru Mata Pelajaran</SelectItem>
                    <SelectItem value="tendik">Tenaga Kependidikan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="staffPosition">Jabatan *</Label>
                <Input
                  id="staffPosition"
                  value={staffForm.position}
                  onChange={(e) => setStaffForm({ ...staffForm, position: e.target.value })}
                  placeholder="Contoh: Guru Kelas I-A"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="staffEdu">Pendidikan Terakhir</Label>
                <Input
                  id="staffEdu"
                  value={staffForm.pendidikan}
                  onChange={(e) => setStaffForm({ ...staffForm, pendidikan: e.target.value })}
                  placeholder="S1 PGSD"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="staffNip">NIP (Opsional)</Label>
                <Input
                  id="staffNip"
                  value={staffForm.nip}
                  onChange={(e) => setStaffForm({ ...staffForm, nip: e.target.value })}
                  placeholder="1972..."
                />
              </div>
            </div>
            {staffForm.group === "guru_mapel" && (
              <div className="space-y-1.5">
                <Label htmlFor="staffMapel">Mata Pelajaran</Label>
                <Input
                  id="staffMapel"
                  value={staffForm.mapel}
                  onChange={(e) => setStaffForm({ ...staffForm, mapel: e.target.value })}
                  placeholder="Contoh: Pendidikan Agama Islam"
                />
              </div>
            )}
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setStaffDialogOpen(false)}>
                Batal
              </Button>
              <Button type="submit">Simpan</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modal Tambah/Edit Sarana Prasarana */}
      <Dialog open={facilityDialogOpen} onOpenChange={setFacilityDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingFacility ? "Edit Sarana Prasarana" : "Tambah Sarana Prasarana"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveFacility} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="facName">Nama Fasilitas *</Label>
              <Input
                id="facName"
                value={facilityForm.name}
                onChange={(e) => setFacilityForm({ ...facilityForm, name: e.target.value })}
                placeholder="Contoh: Ruang Kelas / Lab Sains"
                required
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="facQty">Jumlah</Label>
                <Input
                  id="facQty"
                  type="number"
                  min={1}
                  value={facilityForm.quantity}
                  onChange={(e) =>
                    setFacilityForm({
                      ...facilityForm,
                      quantity: Number.parseInt(e.target.value, 10) || 1,
                    })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="facUnit">Satuan</Label>
                <Input
                  id="facUnit"
                  value={facilityForm.unit}
                  onChange={(e) => setFacilityForm({ ...facilityForm, unit: e.target.value })}
                  placeholder="Ruang / Unit"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="facCond">Kondisi</Label>
                <Select
                  value={facilityForm.condition}
                  onValueChange={(val) =>
                    setFacilityForm({
                      ...facilityForm,
                      condition: val as FacilityItem["condition"],
                    })
                  }
                >
                  <SelectTrigger id="facCond">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Baik">Baik</SelectItem>
                    <SelectItem value="Cukup">Cukup</SelectItem>
                    <SelectItem value="Perlu Perbaikan">Perlu Perbaikan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="facDesc">Keterangan Fasilitas</Label>
              <Textarea
                id="facDesc"
                rows={3}
                value={facilityForm.description}
                onChange={(e) =>
                  setFacilityForm({ ...facilityForm, description: e.target.value })
                }
                placeholder="Kapasitas, kelengkapan alat, atau catatan kondisi..."
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setFacilityDialogOpen(false)}>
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

export default ManageSchoolData;
