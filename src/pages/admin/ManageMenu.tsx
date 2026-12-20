import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { Switch } from "@/components/ui/switch";
import {
  Menu,
  GripVertical,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  CornerDownRight,
} from "lucide-react";
import { toast } from "sonner";
import { useSchoolMock } from "@/context/SchoolMockContext";
import type { MenuChildItem, MenuItemConfig } from "@/data/mockSchoolData";
import { cn } from "@/lib/utils";

type DragState =
  | { type: "parent"; id: string }
  | { type: "child"; parentId: string; id: string }
  | null;

type DropTarget =
  | { type: "parent"; id: string }
  | { type: "child"; parentId: string; id: string }
  | null;

type DialogTarget =
  | { mode: "add-parent" }
  | { mode: "edit-parent"; item: MenuItemConfig }
  | { mode: "add-child"; parentId: string }
  | { mode: "edit-child"; parentId: string; child: MenuChildItem }
  | null;

const ManageMenu = () => {
  const { menuItems, updateMenuItems, resetMenuItems } = useSchoolMock();

  const [dragState, setDragState] = useState<DragState>(null);
  const [dropTarget, setDropTarget] = useState<DropTarget>(null);
  const [dialogTarget, setDialogTarget] = useState<DialogTarget>(null);

  const [formLabel, setFormLabel] = useState("");
  const [formPath, setFormPath] = useState("");
  const [formParentId, setFormParentId] = useState("");
  const [formVisible, setFormVisible] = useState(true);

  const openAddParent = () => {
    setFormLabel("");
    setFormPath("/");
    setFormVisible(true);
    setDialogTarget({ mode: "add-parent" });
  };

  const openEditParent = (item: MenuItemConfig) => {
    setFormLabel(item.label);
    setFormPath(item.path);
    setFormVisible(item.isVisible);
    setDialogTarget({ mode: "edit-parent", item });
  };

  const openAddChild = (parentId?: string) => {
    setFormLabel("");
    setFormPath("/");
    setFormParentId(parentId || menuItems[0]?.id || "");
    setFormVisible(true);
    setDialogTarget({ mode: "add-child", parentId: parentId || menuItems[0]?.id || "" });
  };

  const openEditChild = (parentId: string, child: MenuChildItem) => {
    setFormLabel(child.label);
    setFormPath(child.path);
    setFormParentId(parentId);
    setFormVisible(child.isVisible);
    setDialogTarget({ mode: "edit-child", parentId, child });
  };

  const handleSaveDialog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dialogTarget) return;

    const cleanLabel = formLabel.trim();
    const cleanPath = formPath.trim() || "/";
    if (!cleanLabel) {
      toast.error("Nama menu tidak boleh kosong");
      return;
    }

    if (dialogTarget.mode === "add-parent") {
      const next: MenuItemConfig = {
        id: `menu-${Date.now()}`,
        label: cleanLabel,
        path: cleanPath,
        isVisible: formVisible,
        children: [],
      };
      updateMenuItems([...menuItems, next]);
      toast.success(`Menu "${cleanLabel}" ditambahkan`);
    } else if (dialogTarget.mode === "edit-parent") {
      updateMenuItems(
        menuItems.map((item) =>
          item.id === dialogTarget.item.id
            ? { ...item, label: cleanLabel, path: cleanPath, isVisible: formVisible }
            : item
        )
      );
      toast.success(`Menu "${cleanLabel}" diperbarui`);
    } else if (dialogTarget.mode === "add-child") {
      const targetParentId = formParentId || dialogTarget.parentId;
      const nextChild: MenuChildItem = {
        id: `sub-${Date.now()}`,
        label: cleanLabel,
        path: cleanPath,
        isVisible: formVisible,
      };
      updateMenuItems(
        menuItems.map((item) =>
          item.id === targetParentId
            ? { ...item, children: [...item.children, nextChild] }
            : item
        )
      );
      toast.success(`Submenu "${cleanLabel}" ditambahkan`);
    } else if (dialogTarget.mode === "edit-child") {
      const sourceParentId = dialogTarget.parentId;
      const targetParentId = formParentId || sourceParentId;
      const updatedChild: MenuChildItem = {
        ...dialogTarget.child,
        label: cleanLabel,
        path: cleanPath,
        isVisible: formVisible,
      };

      if (sourceParentId === targetParentId) {
        updateMenuItems(
          menuItems.map((item) =>
            item.id === sourceParentId
              ? {
                  ...item,
                  children: item.children.map((c) =>
                    c.id === updatedChild.id ? updatedChild : c
                  ),
                }
              : item
          )
        );
      } else {
        updateMenuItems(
          menuItems.map((item) => {
            if (item.id === sourceParentId) {
              return {
                ...item,
                children: item.children.filter((c) => c.id !== updatedChild.id),
              };
            }
            if (item.id === targetParentId) {
              return {
                ...item,
                children: [...item.children, updatedChild],
              };
            }
            return item;
          })
        );
      }
      toast.success(`Submenu "${cleanLabel}" diperbarui`);
    }

    setDialogTarget(null);
  };

  // Drag & Drop handlers for top-level menu items
  const handleParentDragStart = (e: React.DragEvent<HTMLDivElement>, id: string) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", id);
    setDragState({ type: "parent", id });
  };

  const handleParentDragOver = (e: React.DragEvent<HTMLDivElement>, targetId: string) => {
    if (!dragState) return;
    if (dragState.type === "parent" && dragState.id === targetId) return;
    if (dragState.type === "child" && dragState.parentId === targetId) return;

    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDropTarget({ type: "parent", id: targetId });
  };

  const handleParentDrop = (e: React.DragEvent<HTMLDivElement>, targetId: string) => {
    e.preventDefault();
    if (!dragState) return;

    if (dragState.type === "parent" && dragState.id !== targetId) {
      const fromIndex = menuItems.findIndex((m) => m.id === dragState.id);
      const toIndex = menuItems.findIndex((m) => m.id === targetId);
      if (fromIndex !== -1 && toIndex !== -1) {
        const next = [...menuItems];
        const [moved] = next.splice(fromIndex, 1);
        next.splice(toIndex, 0, moved);
        updateMenuItems(next);
        toast.success("Urutan menu utama diperbarui");
      }
    } else if (dragState.type === "child" && dragState.parentId !== targetId) {
      let movedChild: MenuChildItem | null = null;
      const withoutSource = menuItems.map((item) => {
        if (item.id !== dragState.parentId) return item;
        const found = item.children.find((c) => c.id === dragState.id);
        if (found) movedChild = found;
        return {
          ...item,
          children: item.children.filter((c) => c.id !== dragState.id),
        };
      });

      if (movedChild) {
        const childToInsert = movedChild;
        updateMenuItems(
          withoutSource.map((item) =>
            item.id === targetId
              ? { ...item, children: [...item.children, childToInsert] }
              : item
          )
        );
        toast.success("Submenu dipindahkan");
      }
    }

    setDragState(null);
    setDropTarget(null);
  };

  // Drag & Drop handlers for child submenu items
  const handleChildDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    parentId: string,
    childId: string
  ) => {
    e.stopPropagation();
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", childId);
    setDragState({ type: "child", parentId, id: childId });
  };

  const handleChildDragOver = (
    e: React.DragEvent<HTMLDivElement>,
    targetParentId: string,
    targetChildId: string
  ) => {
    if (!dragState || dragState.type !== "child") return;
    if (dragState.id === targetChildId) return;

    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = "move";
    setDropTarget({ type: "child", parentId: targetParentId, id: targetChildId });
  };

  const handleChildDrop = (
    e: React.DragEvent<HTMLDivElement>,
    targetParentId: string,
    targetChildId: string
  ) => {
    e.preventDefault();
    e.stopPropagation();
    if (!dragState || dragState.type !== "child" || dragState.id === targetChildId) {
      setDragState(null);
      setDropTarget(null);
      return;
    }

    if (dragState.parentId === targetParentId) {
      updateMenuItems(
        menuItems.map((item) => {
          if (item.id !== targetParentId) return item;
          const fromIndex = item.children.findIndex((c) => c.id === dragState.id);
          const toIndex = item.children.findIndex((c) => c.id === targetChildId);
          if (fromIndex === -1 || toIndex === -1) return item;
          const nextChildren = [...item.children];
          const [moved] = nextChildren.splice(fromIndex, 1);
          nextChildren.splice(toIndex, 0, moved);
          return { ...item, children: nextChildren };
        })
      );
      toast.success("Urutan submenu diperbarui");
    } else {
      let movedChild: MenuChildItem | null = null;
      const withoutSource = menuItems.map((item) => {
        if (item.id !== dragState.parentId) return item;
        const found = item.children.find((c) => c.id === dragState.id);
        if (found) movedChild = found;
        return {
          ...item,
          children: item.children.filter((c) => c.id !== dragState.id),
        };
      });

      if (movedChild) {
        const childToInsert = movedChild;
        updateMenuItems(
          withoutSource.map((item) => {
            if (item.id !== targetParentId) return item;
            const toIndex = item.children.findIndex((c) => c.id === targetChildId);
            const nextChildren = [...item.children];
            nextChildren.splice(toIndex === -1 ? nextChildren.length : toIndex, 0, childToInsert);
            return { ...item, children: nextChildren };
          })
        );
        toast.success("Submenu dipindahkan");
      }
    }

    setDragState(null);
    setDropTarget(null);
  };

  const handleDragEnd = () => {
    setDragState(null);
    setDropTarget(null);
  };

  const moveParent = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= menuItems.length) return;
    const next = [...menuItems];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);
    updateMenuItems(next);
  };

  const moveChild = (parentId: string, index: number, direction: -1 | 1) => {
    updateMenuItems(
      menuItems.map((item) => {
        if (item.id !== parentId) return item;
        const targetIndex = index + direction;
        if (targetIndex < 0 || targetIndex >= item.children.length) return item;
        const nextChildren = [...item.children];
        const [moved] = nextChildren.splice(index, 1);
        nextChildren.splice(targetIndex, 0, moved);
        return { ...item, children: nextChildren };
      })
    );
  };

  const toggleParentVisibility = (id: string) => {
    updateMenuItems(
      menuItems.map((item) => (item.id === id ? { ...item, isVisible: !item.isVisible } : item))
    );
  };

  const toggleChildVisibility = (parentId: string, childId: string) => {
    updateMenuItems(
      menuItems.map((item) =>
        item.id === parentId
          ? {
              ...item,
              children: item.children.map((c) =>
                c.id === childId ? { ...c, isVisible: !c.isVisible } : c
              ),
            }
          : item
      )
    );
  };

  const deleteParent = (item: MenuItemConfig) => {
    updateMenuItems(menuItems.filter((m) => m.id !== item.id));
    toast.success(`Menu "${item.label}" dihapus`);
  };

  const deleteChild = (parentId: string, child: MenuChildItem) => {
    updateMenuItems(
      menuItems.map((item) =>
        item.id === parentId
          ? { ...item, children: item.children.filter((c) => c.id !== child.id) }
          : item
      )
    );
    toast.success(`Submenu "${child.label}" dihapus`);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Kelola Menu</h1>
            <p className="text-muted-foreground mt-1">
              Seret dan lepas (drag &amp; drop) untuk mengatur urutan menu navigasi website
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                resetMenuItems();
                toast.success("Struktur menu dikembalikan ke bawaan");
              }}
              className="gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Default
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => openAddChild()}
              className="gap-2"
              disabled={menuItems.length === 0}
            >
              <CornerDownRight className="h-4 w-4" />
              Tambah Submenu
            </Button>
            <Button type="button" onClick={openAddParent} className="gap-2">
              <Plus className="h-4 w-4" />
              Tambah Menu
            </Button>
          </div>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Menu className="h-5 w-5 text-primary" />
              Struktur Menu Navigasi ({menuItems.length} Menu Utama)
            </CardTitle>
            <CardDescription>
              Tarik ikon pegangan di sebelah kiri untuk menggeser posisi menu utama maupun submenu. Perubahan langsung tersinkron ke header website.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {menuItems.map((item, index) => {
                const isDraggingThisParent =
                  dragState?.type === "parent" && dragState.id === item.id;
                const isDropParentTarget =
                  dropTarget?.type === "parent" && dropTarget.id === item.id;

                return (
                  <div
                    key={item.id}
                    onDragOver={(e) => {
                      if (dragState?.type === "parent") {
                        handleParentDragOver(e, item.id);
                      }
                    }}
                    onDrop={(e) => {
                      if (dragState?.type === "parent") {
                        handleParentDrop(e, item.id);
                      }
                    }}
                    className={cn(
                      "rounded-xl border transition-all",
                      isDropParentTarget
                        ? "border-primary bg-primary/5 ring-2 ring-primary/25"
                        : "border-border bg-card",
                      isDraggingThisParent && "opacity-50"
                    )}
                  >
                    {/* Parent Row */}
                    <div
                      draggable
                      onDragStart={(e) => handleParentDragStart(e, item.id)}
                      onDragOver={(e) => handleParentDragOver(e, item.id)}
                      onDrop={(e) => handleParentDrop(e, item.id)}
                      onDragEnd={handleDragEnd}
                      className="flex items-center gap-3 p-3.5 cursor-grab active:cursor-grabbing select-none"
                    >
                      <GripVertical className="h-4 w-4 text-muted-foreground shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              "font-semibold text-foreground",
                              !item.isVisible && "line-through text-muted-foreground"
                            )}
                          >
                            {item.label}
                          </span>
                          {!item.isVisible && (
                            <span className="text-xs text-muted-foreground">(Disembunyikan)</span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{item.path}</p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          disabled={index === 0}
                          onClick={() => moveParent(index, -1)}
                          title="Geser ke atas"
                          aria-label="Geser menu ke atas"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          disabled={index === menuItems.length - 1}
                          onClick={() => moveParent(index, 1)}
                          title="Geser ke bawah"
                          aria-label="Geser menu ke bawah"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => openAddChild(item.id)}
                          title="Tambah submenu"
                          aria-label="Tambah submenu"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => toggleParentVisibility(item.id)}
                          title={item.isVisible ? "Sembunyikan menu" : "Tampilkan menu"}
                          aria-label="Ubah visibilitas menu"
                        >
                          {item.isVisible ? (
                            <Eye className="h-3.5 w-3.5 text-secondary" />
                          ) : (
                            <EyeOff className="h-3.5 w-3.5 text-muted-foreground" />
                          )}
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => openEditParent(item)}
                          title="Edit menu"
                          aria-label="Edit menu"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => deleteParent(item)}
                          title="Hapus menu"
                          aria-label="Hapus menu"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>

                    {/* Child Submenus */}
                    {item.children.length > 0 && (
                      <div className="px-3.5 pb-3.5 pt-1 pl-9 space-y-1.5 border-t border-border/60 bg-muted/20">
                        {item.children.map((child, childIndex) => {
                          const isDraggingThisChild =
                            dragState?.type === "child" && dragState.id === child.id;
                          const isDropChildTarget =
                            dropTarget?.type === "child" && dropTarget.id === child.id;

                          return (
                            <div
                              key={child.id}
                              draggable
                              onDragStart={(e) => handleChildDragStart(e, item.id, child.id)}
                              onDragOver={(e) => handleChildDragOver(e, item.id, child.id)}
                              onDrop={(e) => handleChildDrop(e, item.id, child.id)}
                              onDragEnd={handleDragEnd}
                              className={cn(
                                "flex items-center gap-2.5 px-3 py-2 rounded-lg border transition-all cursor-grab active:cursor-grabbing select-none",
                                isDropChildTarget
                                  ? "border-primary bg-primary/10 ring-2 ring-primary/25"
                                  : "border-border/70 bg-background",
                                isDraggingThisChild && "opacity-50"
                              )}
                            >
                              <GripVertical className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                              <div className="min-w-0 flex-1">
                                <span
                                  className={cn(
                                    "text-sm font-medium text-foreground",
                                    !child.isVisible && "line-through text-muted-foreground"
                                  )}
                                >
                                  {child.label}
                                </span>
                                <span className="text-xs text-muted-foreground ml-2">
                                  {child.path}
                                </span>
                              </div>
                              <div className="flex items-center gap-0.5 shrink-0">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  className="h-7 w-7"
                                  disabled={childIndex === 0}
                                  onClick={() => moveChild(item.id, childIndex, -1)}
                                  title="Geser submenu ke atas"
                                  aria-label="Geser submenu ke atas"
                                >
                                  <ArrowUp className="h-3 w-3" />
                                </Button>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  className="h-7 w-7"
                                  disabled={childIndex === item.children.length - 1}
                                  onClick={() => moveChild(item.id, childIndex, 1)}
                                  title="Geser submenu ke bawah"
                                  aria-label="Geser submenu ke bawah"
                                >
                                  <ArrowDown className="h-3 w-3" />
                                </Button>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  className="h-7 w-7"
                                  onClick={() => toggleChildVisibility(item.id, child.id)}
                                  title={
                                    child.isVisible ? "Sembunyikan submenu" : "Tampilkan submenu"
                                  }
                                  aria-label="Ubah visibilitas submenu"
                                >
                                  {child.isVisible ? (
                                    <Eye className="h-3 w-3 text-secondary" />
                                  ) : (
                                    <EyeOff className="h-3 w-3 text-muted-foreground" />
                                  )}
                                </Button>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  className="h-7 w-7"
                                  onClick={() => openEditChild(item.id, child)}
                                  title="Edit submenu"
                                  aria-label="Edit submenu"
                                >
                                  <Pencil className="h-3 w-3" />
                                </Button>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  className="h-7 w-7 text-destructive hover:text-destructive"
                                  onClick={() => deleteChild(item.id, child)}
                                  title="Hapus submenu"
                                  aria-label="Hapus submenu"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

              {menuItems.length === 0 && (
                <div className="text-center py-10 border border-dashed border-border rounded-xl">
                  <p className="text-sm text-muted-foreground mb-3">
                    Belum ada menu navigasi yang ditambahkan.
                  </p>
                  <Button type="button" onClick={openAddParent} size="sm" className="gap-1.5">
                    <Plus className="h-4 w-4" />
                    Tambah Menu Pertama
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add / Edit Menu Dialog */}
      <Dialog
        open={dialogTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDialogTarget(null);
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {dialogTarget?.mode === "add-parent" && "Tambah Menu Utama"}
              {dialogTarget?.mode === "edit-parent" && "Edit Menu Utama"}
              {dialogTarget?.mode === "add-child" && "Tambah Submenu"}
              {dialogTarget?.mode === "edit-child" && "Edit Submenu"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveDialog} className="space-y-4">
            {(dialogTarget?.mode === "add-child" || dialogTarget?.mode === "edit-child") && (
              <div className="space-y-1.5">
                <Label htmlFor="menuParent">Menu Induk</Label>
                <Select value={formParentId} onValueChange={setFormParentId}>
                  <SelectTrigger id="menuParent">
                    <SelectValue placeholder="Pilih menu induk" />
                  </SelectTrigger>
                  <SelectContent>
                    {menuItems.map((m) => (
                      <SelectItem key={m.id} value={m.id}>
                        {m.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="menuLabel">Label Menu *</Label>
              <Input
                id="menuLabel"
                value={formLabel}
                onChange={(e) => setFormLabel(e.target.value)}
                placeholder="Contoh: Prestasi Siswa"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="menuPath">Tujuan URL / Path *</Label>
              <Input
                id="menuPath"
                value={formPath}
                onChange={(e) => setFormPath(e.target.value)}
                placeholder="Contoh: /berita atau https://..."
                required
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <Label htmlFor="menuVisible" className="cursor-pointer">
                Tampilkan di header website
              </Label>
              <Switch
                id="menuVisible"
                checked={formVisible}
                onCheckedChange={setFormVisible}
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setDialogTarget(null)}>
                Batal
              </Button>
              <Button type="submit">Simpan Menu</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default ManageMenu;
