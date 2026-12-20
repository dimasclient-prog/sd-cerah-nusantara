import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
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
  SlidersHorizontal,
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  GripVertical,
  Upload,
  RotateCcw,
  ExternalLink,
  Eye,
  EyeOff,
} from "lucide-react";
import { toast } from "sonner";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SCHOOL_IMAGES, type HeroSlideItem } from "@/data/mockSchoolData";
import { SchoolImage } from "@/components/SchoolImage";
import { validateAndCompressImage } from "@/lib/imageUpload";
import { cn } from "@/lib/utils";

const PRESET_HERO_IMAGES = [
  { label: "Halaman Kampus", value: SCHOOL_IMAGES.campus },
  { label: "Pembelajaran Kelas", value: SCHOOL_IMAGES.classroom },
  { label: "Perpustakaan & Literasi", value: SCHOOL_IMAGES.library },
  { label: "Pramuka & Kebun", value: SCHOOL_IMAGES.scouts },
  { label: "Seni & Budaya", value: SCHOOL_IMAGES.arts },
  { label: "Olimpiade Sains", value: SCHOOL_IMAGES.olympiad },
];

const ManageHero = () => {
  const { heroConfig, updateHeroConfig, resetHeroConfig } = useSchoolMock();

  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dropTargetId, setDropTargetId] = useState<string | null>(null);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<HeroSlideItem | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [form, setForm] = useState<Omit<HeroSlideItem, "id">>({
    image: SCHOOL_IMAGES.campus,
    kicker: "",
    title: "",
    subtitle: "",
    primaryCtaLabel: "Daftar PPDB",
    primaryCtaPath: "/ppdb",
    secondaryCtaLabel: "Profil Sekolah",
    secondaryCtaPath: "/profil/tentang",
    isActive: true,
  });

  const openAddSlide = () => {
    setEditingSlide(null);
    setForm({
      image: SCHOOL_IMAGES.campus,
      kicker: "Terakreditasi A · Kurikulum Merdeka",
      title: "",
      subtitle: "",
      primaryCtaLabel: "Daftar PPDB",
      primaryCtaPath: "/ppdb",
      secondaryCtaLabel: "Profil Sekolah",
      secondaryCtaPath: "/profil/tentang",
      isActive: true,
    });
    setDialogOpen(true);
  };

  const openEditSlide = (slide: HeroSlideItem) => {
    setEditingSlide(slide);
    setForm({
      image: slide.image,
      kicker: slide.kicker,
      title: slide.title,
      subtitle: slide.subtitle,
      primaryCtaLabel: slide.primaryCtaLabel ?? "",
      primaryCtaPath: slide.primaryCtaPath ?? "/ppdb",
      secondaryCtaLabel: slide.secondaryCtaLabel ?? "",
      secondaryCtaPath: slide.secondaryCtaPath ?? "/profil/tentang",
      isActive: slide.isActive,
    });
    setDialogOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setIsUploadingImage(true);
      const dataUrl = await validateAndCompressImage(file, 1400);
      setForm((prev) => ({ ...prev, image: dataUrl }));
      toast.success(`Gambar "${file.name}" berhasil diunggah`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Gagal memproses gambar");
    } finally {
      setIsUploadingImage(false);
      e.target.value = "";
    }
  };

  const handleSaveSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Judul utama slide wajib diisi");
      return;
    }

    const cleaned: Omit<HeroSlideItem, "id"> = {
      image: form.image.trim() || SCHOOL_IMAGES.campus,
      kicker: form.kicker.trim(),
      title: form.title.trim(),
      subtitle: form.subtitle.trim(),
      primaryCtaLabel: form.primaryCtaLabel?.trim() || "",
      primaryCtaPath: form.primaryCtaPath?.trim() || "/ppdb",
      secondaryCtaLabel: form.secondaryCtaLabel?.trim() || "",
      secondaryCtaPath: form.secondaryCtaPath?.trim() || "/profil/tentang",
      isActive: form.isActive,
    };

    if (editingSlide) {
      updateHeroConfig({
        ...heroConfig,
        slides: heroConfig.slides.map((s) =>
          s.id === editingSlide.id ? { ...cleaned, id: editingSlide.id } : s
        ),
      });
      toast.success("Slide hero berhasil diperbarui");
    } else {
      updateHeroConfig({
        ...heroConfig,
        slides: [...heroConfig.slides, { ...cleaned, id: `slide-${Date.now()}` }],
      });
      toast.success("Slide hero baru ditambahkan");
    }
    setDialogOpen(false);
  };

  const handleDeleteSlide = (slide: HeroSlideItem) => {
    if (heroConfig.slides.length <= 1) {
      toast.error("Minimal harus terdapat 1 slide pada hero section");
      return;
    }
    updateHeroConfig({
      ...heroConfig,
      slides: heroConfig.slides.filter((s) => s.id !== slide.id),
    });
    toast.success(`Slide "${slide.title}" dihapus`);
  };

  const handleToggleSlideActive = (slideId: string) => {
    const activeCount = heroConfig.slides.filter((s) => s.isActive).length;
    const target = heroConfig.slides.find((s) => s.id === slideId);
    if (target?.isActive && activeCount <= 1) {
      toast.error("Minimal 1 slide harus tetap aktif ditampilkan");
      return;
    }

    updateHeroConfig({
      ...heroConfig,
      slides: heroConfig.slides.map((s) =>
        s.id === slideId ? { ...s, isActive: !s.isActive } : s
      ),
    });
  };

  const moveSlide = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= heroConfig.slides.length) return;
    const nextSlides = [...heroConfig.slides];
    const [moved] = nextSlides.splice(index, 1);
    nextSlides.splice(targetIndex, 0, moved);
    updateHeroConfig({ ...heroConfig, slides: nextSlides });
  };

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, id: string) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", id);
    setDraggedId(id);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>, targetId: string) => {
    if (!draggedId || draggedId === targetId) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDropTargetId(targetId);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetId: string) => {
    e.preventDefault();
    if (!draggedId || draggedId === targetId) {
      setDraggedId(null);
      setDropTargetId(null);
      return;
    }

    const fromIndex = heroConfig.slides.findIndex((s) => s.id === draggedId);
    const toIndex = heroConfig.slides.findIndex((s) => s.id === targetId);
    if (fromIndex !== -1 && toIndex !== -1) {
      const nextSlides = [...heroConfig.slides];
      const [moved] = nextSlides.splice(fromIndex, 1);
      nextSlides.splice(toIndex, 0, moved);
      updateHeroConfig({ ...heroConfig, slides: nextSlides });
      toast.success("Urutan slide hero diperbarui");
    }

    setDraggedId(null);
    setDropTargetId(null);
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDropTargetId(null);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Pengaturan Hero Slider</h1>
            <p className="text-muted-foreground mt-1">
              Atur gambar slide, judul utama, subjudul, tombol CTA, dan perilaku slider di beranda
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/" target="_blank" rel="noopener noreferrer">
              <Button type="button" variant="outline" className="gap-2">
                <ExternalLink className="h-4 w-4" />
                Lihat Beranda
              </Button>
            </Link>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                resetHeroConfig();
                toast.success("Hero slider dikembalikan ke pengaturan awal");
              }}
              className="gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Default
            </Button>
            <Button type="button" onClick={openAddSlide} className="gap-2">
              <Plus className="h-4 w-4" />
              Tambah Slide
            </Button>
          </div>
        </div>

        {/* Global Slider Settings */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SlidersHorizontal className="h-5 w-5 text-primary" />
              Perilaku &amp; Kontrol Slider
            </CardTitle>
            <CardDescription>
              Pengaturan otomatis pergantian slide dan elemen navigasi pada hero beranda
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-muted/40 border border-border">
                <div>
                  <Label htmlFor="heroAutoplay" className="font-semibold text-sm cursor-pointer">
                    Putar Otomatis
                  </Label>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {heroConfig.autoplay ? "Aktif berganti otomatis" : "Manual oleh pengunjung"}
                  </p>
                </div>
                <Switch
                  id="heroAutoplay"
                  checked={heroConfig.autoplay}
                  onCheckedChange={(checked) =>
                    updateHeroConfig({ ...heroConfig, autoplay: checked })
                  }
                />
              </div>

              <div className="p-3.5 rounded-xl bg-muted/40 border border-border space-y-1.5">
                <Label htmlFor="heroInterval" className="font-semibold text-sm">
                  Durasi per Slide (detik)
                </Label>
                <Select
                  value={String(heroConfig.intervalSeconds)}
                  disabled={!heroConfig.autoplay}
                  onValueChange={(val) =>
                    updateHeroConfig({
                      ...heroConfig,
                      intervalSeconds: Number.parseInt(val, 10) || 6,
                    })
                  }
                >
                  <SelectTrigger id="heroInterval" className="h-8 bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[3, 4, 5, 6, 8, 10, 12].map((sec) => (
                      <SelectItem key={sec} value={String(sec)}>
                        {sec} detik
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-muted/40 border border-border">
                <div>
                  <Label htmlFor="heroArrows" className="font-semibold text-sm cursor-pointer">
                    Panah Kiri/Kanan
                  </Label>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Tombol geser di tepi banner
                  </p>
                </div>
                <Switch
                  id="heroArrows"
                  checked={heroConfig.showArrows}
                  onCheckedChange={(checked) =>
                    updateHeroConfig({ ...heroConfig, showArrows: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-muted/40 border border-border">
                <div>
                  <Label htmlFor="heroDots" className="font-semibold text-sm cursor-pointer">
                    Titik Indikator
                  </Label>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Penanda urutan slide bawah
                  </p>
                </div>
                <Switch
                  id="heroDots"
                  checked={heroConfig.showIndicators}
                  onCheckedChange={(checked) =>
                    updateHeroConfig({ ...heroConfig, showIndicators: checked })
                  }
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Slides List */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Daftar Slide Hero ({heroConfig.slides.length})</CardTitle>
            <CardDescription>
              Seret dan lepas (drag &amp; drop) atau gunakan panah atas/bawah untuk mengubah urutan tampil slide
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {heroConfig.slides.map((slide, index) => (
                <div
                  key={slide.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, slide.id)}
                  onDragOver={(e) => handleDragOver(e, slide.id)}
                  onDrop={(e) => handleDrop(e, slide.id)}
                  onDragEnd={handleDragEnd}
                  className={cn(
                    "flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-xl border transition-all cursor-grab active:cursor-grabbing",
                    dropTargetId === slide.id
                      ? "border-primary bg-primary/5 ring-2 ring-primary/25"
                      : "border-border bg-card",
                    draggedId === slide.id && "opacity-50"
                  )}
                >
                  <div className="flex items-center gap-3 shrink-0">
                    <GripVertical className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div className="w-36 aspect-[16/9] rounded-lg overflow-hidden border border-border bg-muted">
                      <SchoolImage
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-primary">
                        Slide {index + 1}
                      </span>
                      {slide.kicker && (
                        <span className="text-xs text-muted-foreground">· {slide.kicker}</span>
                      )}
                      {!slide.isActive && (
                        <span className="text-xs font-semibold text-amber-600">
                          · Disembunyikan
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-base text-foreground truncate">{slide.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{slide.subtitle}</p>
                    <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-muted-foreground">
                      {slide.primaryCtaLabel && (
                        <span>
                          Tombol 1: <strong className="text-foreground">{slide.primaryCtaLabel}</strong>{" "}
                          ({slide.primaryCtaPath})
                        </span>
                      )}
                      {slide.secondaryCtaLabel && (
                        <span>
                          Tombol 2: <strong className="text-foreground">{slide.secondaryCtaLabel}</strong>{" "}
                          ({slide.secondaryCtaPath})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0 self-end md:self-center">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      disabled={index === 0}
                      onClick={() => moveSlide(index, -1)}
                      title="Geser ke atas"
                      aria-label="Geser slide ke atas"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      disabled={index === heroConfig.slides.length - 1}
                      onClick={() => moveSlide(index, 1)}
                      title="Geser ke bawah"
                      aria-label="Geser slide ke bawah"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleToggleSlideActive(slide.id)}
                      title={slide.isActive ? "Sembunyikan slide" : "Tampilkan slide"}
                      aria-label="Ubah visibilitas slide"
                    >
                      {slide.isActive ? (
                        <Eye className="h-4 w-4 text-secondary" />
                      ) : (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => openEditSlide(slide)}
                      title="Edit slide"
                      aria-label="Edit slide"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => handleDeleteSlide(slide)}
                      title="Hapus slide"
                      aria-label="Hapus slide"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add / Edit Hero Slide Modal */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-4xl w-[95vw] max-h-[92vh] overflow-y-auto p-6">
          <DialogHeader className="pb-2 border-b border-border">
            <DialogTitle className="text-xl">
              {editingSlide ? "Edit Slide Hero" : "Tambah Slide Hero Baru"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveSlide} className="space-y-6 pt-2">
            {/* Live Preview */}
            <div className="relative h-52 sm:h-60 rounded-xl overflow-hidden border border-border bg-slate-950">
              <SchoolImage
                src={form.image}
                alt={form.title || "Pratinjau slide hero"}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-slate-950/20" />
              <div className="relative h-full p-6 flex items-center">
                <div className="max-w-xl">
                  {form.kicker && (
                    <p className="text-xs font-medium text-blue-200 mb-1.5">{form.kicker}</p>
                  )}
                  <h4 className="text-xl sm:text-2xl font-bold text-white leading-tight mb-2">
                    {form.title || "Judul Utama Hero Slide"}
                  </h4>
                  {form.subtitle && (
                    <p className="text-xs sm:text-sm text-slate-200 line-clamp-2 mb-3">
                      {form.subtitle}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {form.primaryCtaLabel && (
                      <span className="inline-flex items-center px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-xs font-semibold">
                        {form.primaryCtaLabel}
                      </span>
                    )}
                    {form.secondaryCtaLabel && (
                      <span className="inline-flex items-center px-3 py-1.5 rounded-md border border-white/40 text-white text-xs font-semibold">
                        {form.secondaryCtaLabel}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left: Text Content */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="heroKicker">Teks Label Atas (Kicker)</Label>
                  <Input
                    id="heroKicker"
                    value={form.kicker}
                    onChange={(e) => setForm({ ...form, kicker: e.target.value })}
                    placeholder="Contoh: Terakreditasi A · Kurikulum Merdeka"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="heroTitle">Judul Utama *</Label>
                  <Input
                    id="heroTitle"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Contoh: Selamat Datang di SD Cerah Nusantara"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="heroSubtitle">Subjudul / Deskripsi</Label>
                  <Textarea
                    id="heroSubtitle"
                    rows={3}
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    placeholder="Deskripsi singkat yang tampil di bawah judul..."
                  />
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-muted/40 border border-border">
                  <Label htmlFor="heroSlideActive" className="font-medium cursor-pointer">
                    Tampilkan slide ini di beranda
                  </Label>
                  <Switch
                    id="heroSlideActive"
                    checked={form.isActive}
                    onCheckedChange={(checked) => setForm({ ...form, isActive: checked })}
                  />
                </div>
              </div>

              {/* Right: Image & CTA Buttons */}
              <div className="space-y-4">
                <div className="space-y-2.5 p-4 rounded-xl border border-border bg-muted/30">
                  <Label>Gambar Latar Slide</Label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      className="gap-2"
                      disabled={isUploadingImage}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload className="h-4 w-4" />
                      {isUploadingImage ? "Mengunggah..." : "Upload Gambar"}
                    </Button>
                    <Select
                      value={
                        PRESET_HERO_IMAGES.some((p) => p.value === form.image) ? form.image : ""
                      }
                      onValueChange={(val) => setForm({ ...form, image: val })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih foto sekolah..." />
                      </SelectTrigger>
                      <SelectContent>
                        {PRESET_HERO_IMAGES.map((img) => (
                          <SelectItem key={img.value} value={img.value}>
                            {img.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Input
                    value={form.image.startsWith("data:") ? "" : form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="Atau tempel URL gambar https://..."
                    className="text-xs"
                  />
                </div>

                <div className="space-y-3 p-4 rounded-xl border border-border bg-card">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Tombol Aksi (Kosongkan label untuk menyembunyikan)
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <Label htmlFor="cta1Label" className="text-xs">
                        Label Tombol Utama
                      </Label>
                      <Input
                        id="cta1Label"
                        value={form.primaryCtaLabel ?? ""}
                        onChange={(e) => setForm({ ...form, primaryCtaLabel: e.target.value })}
                        placeholder="Daftar PPDB"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="cta1Path" className="text-xs">
                        Tujuan URL
                      </Label>
                      <Input
                        id="cta1Path"
                        value={form.primaryCtaPath ?? ""}
                        onChange={(e) => setForm({ ...form, primaryCtaPath: e.target.value })}
                        placeholder="/ppdb"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <Label htmlFor="cta2Label" className="text-xs">
                        Label Tombol Kedua
                      </Label>
                      <Input
                        id="cta2Label"
                        value={form.secondaryCtaLabel ?? ""}
                        onChange={(e) => setForm({ ...form, secondaryCtaLabel: e.target.value })}
                        placeholder="Profil Sekolah"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="cta2Path" className="text-xs">
                        Tujuan URL
                      </Label>
                      <Input
                        id="cta2Path"
                        value={form.secondaryCtaPath ?? ""}
                        onChange={(e) => setForm({ ...form, secondaryCtaPath: e.target.value })}
                        placeholder="/profil/tentang"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-border">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Batal
              </Button>
              <Button type="submit">
                {editingSlide ? "Simpan Perubahan Slide" : "Tambahkan Slide"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default ManageHero;
