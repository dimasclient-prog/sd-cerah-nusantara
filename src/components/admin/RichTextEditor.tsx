import { useEffect, useRef, useState } from "react";
import { useEditor, EditorContent, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import Image from "@tiptap/extension-image";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Heading2,
  Heading3,
  Pilcrow,
  List,
  ListOrdered,
  Quote,
  Minus,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Link as LinkIcon,
  Unlink,
  ImagePlus,
  Undo2,
  Redo2,
  RemoveFormatting,
  Code2,
  FileText,
  Check,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { validateAndCompressImage } from "@/lib/imageUpload";
import { cn } from "@/lib/utils";

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

function normalizeInitialHtml(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const looksLikeHtml = /<\/?[a-z][\s\S]*>/i.test(trimmed);
  if (looksLikeHtml) return trimmed;
  return trimmed
    .split(/\n{2,}/)
    .map((p) => `<p>${p.replace(/\n/g, "<br />")}</p>`)
    .join("");
}

function formatHtmlForSource(html: string): string {
  const trimmed = html.trim();
  if (!trimmed) return "";
  return trimmed
    .replace(/></g, ">\n<")
    .replace(/(<\/(?:p|h1|h2|h3|h4|ul|ol|blockquote|hr)>|<img\b[^>]*>)\n/gi, "$1\n\n")
    .trim();
}

export function RichTextEditor({
  value,
  onChange,
  placeholder = "Tulis isi berita lengkap seperti di pengolah kata...",
}: RichTextEditorProps) {
  const [mode, setMode] = useState<"visual" | "html">("visual");
  const [htmlSource, setHtmlSource] = useState<string>(() =>
    formatHtmlForSource(normalizeInitialHtml(value))
  );
  const [isLinkInputOpen, setIsLinkInputOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [isUploadingInlineImage, setIsUploadingInlineImage] = useState(false);

  const lastEmittedRef = useRef<string>(normalizeInitialHtml(value));
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const editorRef = useRef<Editor | null>(null);
  const insertImageFilesRef = useRef<(files: FileList | File[], dropPos?: number) => Promise<void>>(
    async () => {}
  );

  insertImageFilesRef.current = async (files: FileList | File[], dropPos?: number) => {
    const editorInstance = editorRef.current;
    if (!editorInstance) return;

    const imageFiles = Array.from(files).filter((file) => file.type.startsWith("image/"));
    if (imageFiles.length === 0) return;

    try {
      setIsUploadingInlineImage(true);
      for (const file of imageFiles) {
        const dataUrl = await validateAndCompressImage(file, 1000);
        const altText = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ") || "Gambar berita";
        const chain = editorInstance.chain().focus();
        if (typeof dropPos === "number") {
          chain.setTextSelection(dropPos);
        }
        chain.setImage({ src: dataUrl, alt: altText }).run();
      }
      toast.success(
        imageFiles.length > 1
          ? `${imageFiles.length} gambar berhasil disisipkan`
          : "Gambar berhasil disisipkan ke dalam artikel"
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Gagal menyisipkan gambar");
    } finally {
      setIsUploadingInlineImage(false);
    }
  };

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [2, 3, 4],
        },
        link: {
          openOnClick: false,
          autolink: true,
          HTMLAttributes: {
            rel: "noopener noreferrer",
            target: "_blank",
          },
        },
      }),
      Image.configure({
        inline: false,
        allowBase64: true,
        HTMLAttributes: {
          class: "rounded-xl max-w-full h-auto my-4 border border-border",
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Placeholder.configure({
        placeholder,
      }),
    ],
    content: normalizeInitialHtml(value),
    editorProps: {
      attributes: {
        class:
          "tiptap prose prose-slate max-w-none prose-headings:font-bold prose-a:text-primary prose-img:rounded-xl prose-img:my-4 prose-img:border prose-img:border-border min-h-[300px] max-h-[420px] overflow-y-auto px-4 py-3.5 focus:outline-none text-sm sm:text-base leading-relaxed",
      },
      handleDrop: (view, event, _slice, moved) => {
        if (moved || !event.dataTransfer?.files?.length) return false;
        const hasImage = Array.from(event.dataTransfer.files).some((file) =>
          file.type.startsWith("image/")
        );
        if (!hasImage) return false;

        event.preventDefault();
        const coords = view.posAtCoords({ left: event.clientX, top: event.clientY });
        void insertImageFilesRef.current(event.dataTransfer.files, coords?.pos);
        return true;
      },
      handlePaste: (_view, event) => {
        const files = event.clipboardData?.files;
        if (!files?.length) return false;
        const hasImage = Array.from(files).some((file) => file.type.startsWith("image/"));
        if (!hasImage) return false;

        event.preventDefault();
        void insertImageFilesRef.current(files);
        return true;
      },
    },
    onUpdate: ({ editor: currentEditor }) => {
      const html = currentEditor.isEmpty ? "" : currentEditor.getHTML();
      lastEmittedRef.current = html;
      onChange(html);
    },
  });

  useEffect(() => {
    editorRef.current = editor;
  }, [editor]);

  const editorState = useEditorState({
    editor,
    selector: (ctx) => {
      const ed = ctx.editor;
      if (!ed) return null;
      return {
        isParagraph: ed.isActive("paragraph"),
        isH2: ed.isActive("heading", { level: 2 }),
        isH3: ed.isActive("heading", { level: 3 }),
        isBold: ed.isActive("bold"),
        isItalic: ed.isActive("italic"),
        isUnderline: ed.isActive("underline"),
        isStrike: ed.isActive("strike"),
        isAlignLeft: ed.isActive({ textAlign: "left" }),
        isAlignCenter: ed.isActive({ textAlign: "center" }),
        isAlignRight: ed.isActive({ textAlign: "right" }),
        isAlignJustify: ed.isActive({ textAlign: "justify" }),
        isBulletList: ed.isActive("bulletList"),
        isOrderedList: ed.isActive("orderedList"),
        isBlockquote: ed.isActive("blockquote"),
        isLink: ed.isActive("link"),
        canUndo: ed.can().chain().focus().undo().run(),
        canRedo: ed.can().chain().focus().redo().run(),
      };
    },
  });

  // Keep Tiptap synced when external value changes (e.g. switching articles)
  useEffect(() => {
    if (!editor) return;
    const normalized = normalizeInitialHtml(value);
    if (normalized === lastEmittedRef.current) return;

    lastEmittedRef.current = normalized;
    setHtmlSource(formatHtmlForSource(normalized));
    editor.commands.setContent(normalized || "", { emitUpdate: false });
  }, [editor, value]);

  const switchMode = (nextMode: "visual" | "html") => {
    if (nextMode === mode) return;

    if (nextMode === "html") {
      const currentHtml = editor ? (editor.isEmpty ? "" : editor.getHTML()) : value;
      setHtmlSource(formatHtmlForSource(currentHtml));
      setIsLinkInputOpen(false);
      setMode("html");
    } else {
      const normalized = normalizeInitialHtml(htmlSource);
      lastEmittedRef.current = normalized;
      onChange(normalized);
      if (editor) {
        editor.commands.setContent(normalized || "", { emitUpdate: false });
      }
      setMode("visual");
    }
  };

  const handleHtmlSourceChange = (nextRaw: string) => {
    setHtmlSource(nextRaw);
    lastEmittedRef.current = nextRaw;
    onChange(nextRaw);
  };

  const handleInlineImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    await insertImageFilesRef.current(files);
    e.target.value = "";
  };

  const openLinkEditor = () => {
    if (!editor) return;
    const existingHref = (editor.getAttributes("link").href as string | undefined) ?? "";
    setLinkUrl(existingHref || "https://");
    setIsLinkInputOpen((prev) => !prev);
  };

  const applyLink = () => {
    if (!editor) return;
    const trimmed = linkUrl.trim();
    if (!trimmed) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
    } else {
      const safeHref = /^(https?:|mailto:|tel:|\/|#)/i.test(trimmed)
        ? trimmed
        : `https://${trimmed}`;
      editor.chain().focus().extendMarkRange("link").setLink({ href: safeHref }).run();
    }
    setIsLinkInputOpen(false);
    setLinkUrl("");
  };

  const ToolbarButton = ({
    active,
    disabled,
    onClick,
    title,
    children,
  }: {
    active?: boolean;
    disabled?: boolean;
    onClick: () => void;
    title: string;
    children: React.ReactNode;
  }) => (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      disabled={disabled}
      onClick={onClick}
      title={title}
      aria-label={title}
      aria-pressed={active}
      className={cn(
        "h-8 w-8 p-0 rounded-md transition-colors",
        active
          ? "bg-primary/15 text-primary hover:bg-primary/20 hover:text-primary"
          : "text-foreground/80 hover:bg-muted hover:text-foreground"
      )}
    >
      {children}
    </Button>
  );

  return (
    <div className="border border-input rounded-xl overflow-hidden bg-background shadow-sm">
      <input
        ref={imageInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        onChange={handleInlineImageChange}
        className="hidden"
      />

      {/* Top Bar: Mode Switcher (Default Visual Word vs HTML) + Undo/Redo */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-2 bg-muted/50 border-b border-border">
        <div className="inline-flex items-center p-0.5 bg-background rounded-lg border border-border">
          <button
            type="button"
            onClick={() => switchMode("visual")}
            className={cn(
              "inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-colors",
              mode === "visual"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <FileText className="w-3.5 h-3.5" />
            Mode Visual (Word)
          </button>
          <button
            type="button"
            onClick={() => switchMode("html")}
            className={cn(
              "inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-colors",
              mode === "html"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Code2 className="w-3.5 h-3.5" />
            Mode HTML
          </button>
        </div>

        {mode === "visual" && editor && (
          <div className="flex items-center gap-0.5">
            <ToolbarButton
              disabled={!editorState?.canUndo}
              onClick={() => editor.chain().focus().undo().run()}
              title="Urungkan (Ctrl+Z)"
            >
              <Undo2 className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton
              disabled={!editorState?.canRedo}
              onClick={() => editor.chain().focus().redo().run()}
              title="Ulangi (Ctrl+Y)"
            >
              <Redo2 className="w-4 h-4" />
            </ToolbarButton>
          </div>
        )}
      </div>

      {/* Formatting Toolbar (Visual Word Mode Only) */}
      {mode === "visual" && editor && (
        <div className="flex flex-wrap items-center gap-0.5 px-2.5 py-1.5 bg-muted/25 border-b border-border">
          {/* Headings & Paragraph */}
          <ToolbarButton
            active={editorState?.isParagraph}
            onClick={() => editor.chain().focus().setParagraph().run()}
            title="Paragraf Normal"
          >
            <Pilcrow className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            active={editorState?.isH2}
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            title="Judul Bagian (H2)"
          >
            <Heading2 className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            active={editorState?.isH3}
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            title="Subjudul (H3)"
          >
            <Heading3 className="w-4 h-4" />
          </ToolbarButton>

          <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />

          {/* Inline Marks */}
          <ToolbarButton
            active={editorState?.isBold}
            onClick={() => editor.chain().focus().toggleBold().run()}
            title="Tebal (Ctrl+B)"
          >
            <Bold className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            active={editorState?.isItalic}
            onClick={() => editor.chain().focus().toggleItalic().run()}
            title="Miring (Ctrl+I)"
          >
            <Italic className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            active={editorState?.isUnderline}
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            title="Garis Bawah (Ctrl+U)"
          >
            <UnderlineIcon className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            active={editorState?.isStrike}
            onClick={() => editor.chain().focus().toggleStrike().run()}
            title="Coret Teks"
          >
            <Strikethrough className="w-4 h-4" />
          </ToolbarButton>

          <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />

          {/* Alignment */}
          <ToolbarButton
            active={editorState?.isAlignLeft}
            onClick={() => editor.chain().focus().setTextAlign("left").run()}
            title="Rata Kiri"
          >
            <AlignLeft className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            active={editorState?.isAlignCenter}
            onClick={() => editor.chain().focus().setTextAlign("center").run()}
            title="Rata Tengah"
          >
            <AlignCenter className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            active={editorState?.isAlignRight}
            onClick={() => editor.chain().focus().setTextAlign("right").run()}
            title="Rata Kanan"
          >
            <AlignRight className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            active={editorState?.isAlignJustify}
            onClick={() => editor.chain().focus().setTextAlign("justify").run()}
            title="Rata Kiri-Kanan"
          >
            <AlignJustify className="w-4 h-4" />
          </ToolbarButton>

          <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />

          {/* Lists & Blocks */}
          <ToolbarButton
            active={editorState?.isBulletList}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            title="Daftar Poin"
          >
            <List className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            active={editorState?.isOrderedList}
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            title="Daftar Bernomor"
          >
            <ListOrdered className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            active={editorState?.isBlockquote}
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            title="Kutipan"
          >
            <Quote className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
            title="Garis Pemisah"
          >
            <Minus className="w-4 h-4" />
          </ToolbarButton>

          <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />

          {/* Image Upload, Links & Clear Format */}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={isUploadingInlineImage}
            onClick={() => imageInputRef.current?.click()}
            title="Upload & Sisipkan Gambar di Posisi Kursor"
            className="h-8 px-2 gap-1.5 rounded-md text-xs font-medium text-foreground/85 hover:bg-muted hover:text-foreground"
          >
            <ImagePlus className="w-4 h-4 text-primary" />
            <span className="hidden sm:inline">
              {isUploadingInlineImage ? "Mengunggah..." : "Sisipkan Gambar"}
            </span>
          </Button>
          <ToolbarButton
            active={editorState?.isLink || isLinkInputOpen}
            onClick={openLinkEditor}
            title="Sisipkan / Edit Tautan"
          >
            <LinkIcon className="w-4 h-4" />
          </ToolbarButton>
          {editorState?.isLink && (
            <ToolbarButton
              onClick={() => editor.chain().focus().unsetLink().run()}
              title="Hapus Tautan"
            >
              <Unlink className="w-4 h-4" />
            </ToolbarButton>
          )}
          <ToolbarButton
            onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}
            title="Bersihkan Format"
          >
            <RemoveFormatting className="w-4 h-4" />
          </ToolbarButton>
        </div>
      )}

      {/* Inline Link Input Bar */}
      {mode === "visual" && isLinkInputOpen && (
        <div className="flex items-center gap-2 px-3 py-2 bg-primary/5 border-b border-border">
          <Input
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                applyLink();
              } else if (e.key === "Escape") {
                setIsLinkInputOpen(false);
              }
            }}
            placeholder="https://contoh.sch.id/informasi"
            className="h-8 text-xs flex-1"
            autoFocus
          />
          <Button type="button" size="sm" className="h-8 px-2.5 gap-1 text-xs" onClick={applyLink}>
            <Check className="w-3.5 h-3.5" />
            Terapkan
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => setIsLinkInputOpen(false)}
            aria-label="Tutup input tautan"
          >
            <X className="w-3.5 h-3.5" />
          </Button>
        </div>
      )}

      {/* Content Area: Visual Tiptap Editor OR Raw HTML Source */}
      {mode === "visual" ? (
        <div className="bg-card">
          <EditorContent editor={editor} />
        </div>
      ) : (
        <Textarea
          value={htmlSource}
          onChange={(e) => handleHtmlSourceChange(e.target.value)}
          placeholder="<p>Tulis atau tempel kode HTML berita di sini...</p>"
          className="min-h-[344px] max-h-[464px] border-0 rounded-none focus-visible:ring-0 font-mono text-xs sm:text-sm leading-relaxed bg-slate-950 text-slate-100 p-4 resize-y"
        />
      )}
    </div>
  );
}
