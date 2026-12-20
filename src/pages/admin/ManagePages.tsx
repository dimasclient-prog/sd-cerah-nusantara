import { useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  FileText,
  ExternalLink,
  Plus,
  Pencil,
  Trash2,
  Search,
  Copy,
  Globe,
  FileClock,
  Layers,
} from "lucide-react";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { toast } from "sonner";
import { useSchoolMock } from "@/context/SchoolMockContext";
import type { SchoolPage } from "@/data/mockSchoolData";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { cn } from "@/lib/utils";

function slugifyPath(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 60);
}

const ManagePages = () => {
  const { pages, addPage, updatePage, deletePage } = useSchoolMock();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPage, setEditingPage] = useState<SchoolPage | null>(null);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [useCustomContent, setUseCustomContent] = useState(true);

  const resetForm = () => {
    setEditingPage(null);
    setTitle("");
    setSlug("");
    setSlugManuallyEdited(false);
    setDescription("");
    setContent("");
    setIsPublished(true);
    setUseCustomContent(true);
  };

  const openAddDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const openEditDialog = (page: SchoolPage) => {
    setEditingPage(page);
    setTitle(page.title);
    setSlug(page.slug);
    setSlugManuallyEdited(true);
    setDescription(page.description);
    setContent(page.content);
    setIsPublished(page.is_published);
    setUseCustomContent(page.is_system ? Boolean(page.useCustomContent) : true);
    setIsDialogOpen(true);
  };

  const handleTitleChange = (nextTitle: string) => {
    setTitle(nextTitle);
    if (!editingPage && !slugManuallyEdited) {
      setSlug(slugifyPath(nextTitle));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cleanTitle = title.trim();
    if (!cleanTitle) {
      toast.error("Judul halaman tidak boleh kosong");
      return;
    }

    if (editingPage) {
      if (editingPage.is_system) {
        updatePage(editingPage.id, {
          title: cleanTitle,
          description: description.trim(),
          content: content.trim(),
          useCustomContent,
          is_published: isPublished,
        });
      } else {
        const cleanSlug = slugifyPath(slug || cleanTitle) || editingPage.slug;
        const duplicateSlug = pages.some(
          (p) => p.id !== editingPage.id && !p.is_system && p.slug === cleanSlug
        );
        if (duplicateSlug) {
          toast.error("Slug URL sudah digunakan oleh halaman lain");
          return;
        }
        updatePage(editingPage.id, {
          title: cleanTitle,
          slug: cleanSlug,
          path: `/halaman/${cleanSlug}`,
          description: description.trim(),
          content: content.trim(),
          useCustomContent: true,
          is_published: isPublished,
        });
      }
      toast.success(
        isPublished
          ? `Halaman "${cleanTitle}" diperbarui dan diterbitkan`
          : `Halaman "${cleanTitle}" disimpan sebagai Draft`
      );
    } else {
      const cleanSlug = slugifyPath(slug || cleanTitle) || `halaman-${Date.now()}`;
      const duplicateSlug = pages.some((p) => !p.is_system && p.slug === cleanSlug);
      if (duplicateSlug) {
        toast.error("Slug URL sudah digunakan. Silakan pilih slug lain.");
        return;
      }

      addPage({
        title: cleanTitle,
        slug: cleanSlug,
        path: `/halaman/${cleanSlug}`,
        description: description.trim(),
        content: content.trim() || `<p>${description.trim() || cleanTitle}</p>`,
        useCustomContent: true,
        is_published: isPublished,
        is_system: false,
      });
      toast.success(
        isPublished
          ? `Halaman "${cleanTitle}" berhasil diterbitkan`
          : `Halaman "${cleanTitle}" disimpan sebagai Draft`
      );
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const handleTogglePublish = (page: SchoolPage) => {
    const nextStatus = !page.is_published;
    updatePage(page.id, { is_published: nextStatus });
    toast.success(
      nextStatus
        ? `Halaman "${page.title}" sekarang Terbit`
        : `Halaman "${page.title}" diubah menjadi Draft`
    );
  };

  const handleDelete = (page: SchoolPage) => {
    if (page.is_system) {
      toast.error("Halaman bawaan sistem tidak dapat dihapus, gunakan status Draft untuk menonaktifkan.");
      return;
    }
    deletePage(page.id);
    toast.success(`Halaman "${page.title}" dihapus`);
  };

  const handleCopyPath = (path: string) => {
    const fullUrl = `${window.location.origin}${path}`;
    navigator.clipboard.writeText(fullUrl);
    toast.success(`URL ${path} disalin`);
  };

  const publishedCount = pages.filter((p) => p.is_published).length;
  const draftCount = pages.length - publishedCount;

  const filteredPages = pages.filter((page) => {
    const matchesSearch =
      page.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      page.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
      page.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "published" && page.is_published) ||
      (statusFilter === "draft" && !page.is_published);

    return matchesSearch && matchesStatus;
  });

  const previewPath = editingPage?.is_system
    ? editingPage.path
    : `/halaman/${slugifyPath(slug || title) || "slug-halaman"}`;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Kelola Halaman</h1>
            <p className="text-muted-foreground mt-1">
              Buat halaman baru, edit konten halaman, dan atur status Draft atau Publish
            </p>
          </div>
          <Button onClick={openAddDialog} className="gap-2">
            <Plus className="h-4 w-4" />
            Tambah Halaman
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="border-border">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Total Halaman</p>
                <p className="text-2xl font-bold text-foreground tabular-nums mt-1">
                  {pages.length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Halaman Terbit</p>
                <p className="text-2xl font-bold text-secondary tabular-nums mt-1">
                  {publishedCount}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Halaman Draft</p>
                <p className="text-2xl font-bold text-amber-600 tabular-nums mt-1">
                  {draftCount}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
                <FileClock className="w-5 h-5" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pages List */}
        <Card className="border-border">
          <CardHeader>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Daftar Halaman ({filteredPages.length})
              </CardTitle>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="inline-flex items-center p-1 bg-muted rounded-lg self-start">
                  {(
                    [
                      { key: "all", label: "Semua" },
                      { key: "published", label: "Terbit" },
                      { key: "draft", label: "Draft" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setStatusFilter(item.key)}
                      className={cn(
                        "px-3 py-1 rounded-md text-xs font-semibold transition-colors",
                        statusFilter === item.key
                          ? "bg-card text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                  <Input
                    placeholder="Cari halaman..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 sm:w-64"
                  />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Halaman</TableHead>
                  <TableHead>URL / Rute</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Diperbarui</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPages.map((page) => (
                  <TableRow key={page.id}>
                    <TableCell className="max-w-xs">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground truncate">
                            {page.title}
                          </span>
                          <span className="text-[11px] font-medium text-muted-foreground">
                            {page.is_system ? "· Bawaan" : "· Kustom"}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {page.description || "Tidak ada deskripsi"}
                        </p>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <code className="text-xs font-mono text-foreground/85 bg-muted px-2 py-0.5 rounded">
                          {page.path}
                        </code>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => handleCopyPath(page.path)}
                          title="Salin URL halaman"
                          aria-label={`Salin URL ${page.title}`}
                        >
                          <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                        </Button>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={page.is_published}
                          onCheckedChange={() => handleTogglePublish(page)}
                          aria-label={`Ubah status publikasi ${page.title}`}
                        />
                        <span
                          className={cn(
                            "text-xs font-semibold",
                            page.is_published ? "text-secondary" : "text-amber-600"
                          )}
                        >
                          {page.is_published ? "Terbit" : "Draft"}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="text-sm text-muted-foreground tabular-nums whitespace-nowrap">
                      {format(new Date(page.updated_at), "dd MMM yyyy", {
                        locale: localeId,
                      })}
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Link to={page.path} target="_blank" rel="noopener noreferrer">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            title="Lihat halaman"
                            aria-label={`Buka ${page.title}`}
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(page)}
                          title="Edit halaman"
                          aria-label={`Edit ${page.title}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          disabled={page.is_system}
                          onClick={() => handleDelete(page)}
                          className="text-destructive hover:text-destructive disabled:opacity-30"
                          title={
                            page.is_system
                              ? "Halaman bawaan tidak dapat dihapus"
                              : "Hapus halaman"
                          }
                          aria-label={`Hapus ${page.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}

                {filteredPages.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                      Tidak ada halaman yang sesuai dengan pencarian atau filter status.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Add / Edit Page Modal */}
      <Dialog
        open={isDialogOpen}
        onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}
      >
        <DialogContent className="max-w-5xl w-[95vw] max-h-[92vh] overflow-y-auto p-6">
          <DialogHeader className="pb-2 border-b border-border">
            <DialogTitle className="text-xl">
              {editingPage ? `Edit Halaman: ${editingPage.title}` : "Tambah Halaman Baru"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6 pt-2">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Editor Column */}
              <div className="lg:col-span-2 space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="pageTitle">Judul Halaman *</Label>
                  <Input
                    id="pageTitle"
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Contoh: Tata Tertib Siswa"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="pageDescription">Subjudul / Deskripsi Halaman</Label>
                  <Textarea
                    id="pageDescription"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Penjelasan singkat yang tampil di bagian header halaman"
                    rows={2}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Konten Halaman</Label>
                  <RichTextEditor
                    key={editingPage?.id ?? "new-page"}
                    value={content}
                    onChange={setContent}
                    placeholder="Tulis isi halaman secara visual seperti Word, sisipkan gambar, atau beralih ke Mode HTML..."
                  />
                  <p className="text-xs text-muted-foreground">
                    Mendukung Mode Visual (Word), sisipkan gambar langsung di dalam teks, serta Mode HTML.
                  </p>
                </div>
              </div>

              {/* Right Settings Column */}
              <div className="space-y-4">
                <div className="space-y-3 p-4 rounded-xl border border-border bg-muted/30">
                  <h3 className="text-sm font-semibold text-foreground">Alamat URL &amp; Tipe</h3>

                  {editingPage?.is_system ? (
                    <div className="space-y-1.5">
                      <Label className="text-xs text-muted-foreground">Rute Halaman Bawaan</Label>
                      <div className="px-3 py-2 rounded-lg bg-background border border-border font-mono text-xs text-foreground">
                        {editingPage.path}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Rute halaman bawaan bersifat tetap agar seluruh tautan sistem tetap berfungsi.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="pageSlug">Slug URL *</Label>
                        <Input
                          id="pageSlug"
                          value={slug}
                          onChange={(e) => {
                            setSlugManuallyEdited(true);
                            setSlug(slugifyPath(e.target.value));
                          }}
                          placeholder="tata-tertib-siswa"
                          className="font-mono text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground">Pratinjau Alamat:</span>
                        <div className="px-3 py-1.5 rounded-md bg-background border border-border font-mono text-xs text-primary break-all">
                          {previewPath}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4 p-4 rounded-xl border border-border bg-card">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Status Publikasi</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setIsPublished(true)}
                        className={cn(
                          "px-3 py-2 rounded-lg border text-xs font-semibold transition-colors",
                          isPublished
                            ? "bg-secondary text-secondary-foreground border-secondary"
                            : "bg-background text-muted-foreground border-border hover:text-foreground"
                        )}
                      >
                        Publish (Terbit)
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsPublished(false)}
                        className={cn(
                          "px-3 py-2 rounded-lg border text-xs font-semibold transition-colors",
                          !isPublished
                            ? "bg-amber-500 text-white border-amber-500"
                            : "bg-background text-muted-foreground border-border hover:text-foreground"
                        )}
                      >
                        Draft
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {isPublished
                        ? "Halaman dapat diakses oleh seluruh pengunjung website."
                        : "Halaman disembunyikan dari menu publik dan menampilkan status Draft."}
                    </p>
                  </div>

                  {editingPage?.is_system && (
                    <div className="pt-3 border-t border-border space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="useCustomContent" className="text-xs font-semibold cursor-pointer">
                          Ganti isi bawaan dengan konten editor
                        </Label>
                        <Switch
                          id="useCustomContent"
                          checked={useCustomContent}
                          onCheckedChange={setUseCustomContent}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {useCustomContent
                          ? "Seluruh tampilan halaman akan diganti dengan judul, deskripsi, dan konten editor di samping."
                          : "Tampilan interaktif bawaan tetap dipertahankan; isi editor akan tampil sebagai bagian tambahan jika diisi."}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-border">
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Batal
              </Button>
              <Button type="submit">
                {isPublished ? "Simpan & Terbitkan" : "Simpan sebagai Draft"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default ManagePages;
