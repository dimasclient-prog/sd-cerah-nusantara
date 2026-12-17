import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, ChevronDown, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Beranda", href: "/" },
  {
    name: "Profil",
    href: "#",
    children: [
      { name: "Tentang Sekolah", href: "/profil/tentang" },
      { name: "Visi & Misi", href: "/profil/visi-misi" },
      { name: "Struktur Organisasi", href: "/profil/struktur" },
      { name: "Guru & Staff", href: "/profil/guru-staff" },
    ],
  },
  {
    name: "Akademik",
    href: "#",
    children: [
      { name: "Kurikulum", href: "/akademik/kurikulum" },
      { name: "Kalender Akademik", href: "/akademik/kalender" },
      { name: "Jadwal Pelajaran", href: "/akademik/jadwal" },
    ],
  },
  { name: "PPDB", href: "/ppdb" },
  { name: "Berita", href: "/berita" },
  { name: "Galeri", href: "/galeri" },
  { name: "Kontak", href: "/kontak" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      {/* Top Bar */}
      <div className="bg-gradient-header text-primary-foreground">
        <div className="container-school py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <a href="tel:+62211234567" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
                <Phone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">(021) 123-4567</span>
              </a>
              <a href="mailto:info@sdnegeri1.sch.id" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
                <Mail className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">info@sdnegeri1.sch.id</span>
              </a>
            </div>
            <div className="text-xs opacity-90">
              Jam Operasional: Senin - Sabtu, 07:00 - 14:00 WIB
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container-school">
        <nav className="flex items-center justify-between py-3 lg:py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-hero rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <GraduationCap className="w-5 h-5 lg:w-6 lg:h-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base lg:text-lg text-foreground leading-tight">
                SD Terbaik Indonesia
              </span>
              <span className="text-xs text-muted-foreground">
                Madura Pamekasan
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={item.href}
                  className={cn(
                    "flex items-center gap-1 px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
                    isActive(item.href)
                      ? "text-primary bg-primary-light"
                      : "text-foreground hover:text-primary hover:bg-muted"
                  )}
                >
                  {item.name}
                  {item.children && (
                    <ChevronDown className={cn(
                      "w-4 h-4 transition-transform duration-200",
                      openDropdown === item.name && "rotate-180"
                    )} />
                  )}
                </Link>

                {/* Dropdown */}
                {item.children && openDropdown === item.name && (
                  <div className="absolute top-full left-0 pt-2 animate-fade-in">
                    <div className="bg-card rounded-xl shadow-lg border border-border py-2 min-w-[200px]">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          to={child.href}
                          className="block px-4 py-2.5 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-2">
            <Link
              to="/auth"
              className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Login
            </Link>
            <Link
              to="/ppdb"
              className="btn-primary text-sm"
            >
              Daftar PPDB
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 animate-fade-in">
            <div className="flex flex-col gap-1">
              {navigation.map((item) => (
                <div key={item.name}>
                  <Link
                    to={item.href}
                    className={cn(
                      "flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                      isActive(item.href)
                        ? "text-primary bg-primary-light"
                        : "text-foreground hover:bg-muted"
                    )}
                    onClick={() => !item.children && setMobileMenuOpen(false)}
                  >
                    {item.name}
                    {item.children && <ChevronDown className="w-4 h-4" />}
                  </Link>
                  {item.children && (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          to={child.href}
                          className="block px-4 py-2.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/auth"
                className="btn-outline text-center mt-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/ppdb"
                className="btn-primary text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Daftar PPDB
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
