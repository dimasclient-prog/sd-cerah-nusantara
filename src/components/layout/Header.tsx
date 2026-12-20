import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SchoolLogo } from "@/components/SchoolLogo";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { settings, menuItems, pages } = useSchoolMock();

  const isPathDrafted = (path: string) => {
    const matched = pages.find((p) => p.path === path);
    return matched ? !matched.is_published : false;
  };

  const visibleNavigation = menuItems
    .filter((item) => item.isVisible)
    .map((item) => ({
      ...item,
      visibleChildren: item.children.filter(
        (child) => child.isVisible && !isPathDrafted(child.path)
      ),
    }))
    .filter((item) => {
      if (item.children.length > 0 && item.visibleChildren.length > 0) return true;
      return !isPathDrafted(item.path);
    });

  const isActive = (href: string, children?: { path: string }[]) => {
    if (children && children.length > 0) {
      return children.some((child) => child.path !== "#" && location.pathname.startsWith(child.path));
    }
    if (href === "/") return location.pathname === "/";
    if (href === "#") return false;
    return location.pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="container-school">
        <nav className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: Single-line brand wordmark */}
          <Link to="/" className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group">
            <SchoolLogo
              src={settings.logoUrl}
              alt={settings.schoolName}
              size="sm"
            />
            <span className="font-bold text-base sm:text-lg text-foreground tracking-tight">
              {settings.shortName}
            </span>
          </Link>

          {/* Zone 2: Dynamic single-line text nav links */}
          <div className="hidden lg:flex items-center gap-7">
            {visibleNavigation.map((item) => {
              const hasChildren = item.visibleChildren.length > 0;
              const isExternal = /^https?:\/\//i.test(item.path);
              const linkClass = cn(
                "inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors border-b-2",
                isActive(item.path, item.visibleChildren)
                  ? "text-primary border-primary"
                  : "text-muted-foreground border-transparent hover:text-foreground hover:border-border"
              );

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => hasChildren && setOpenDropdown(item.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  {isExternal ? (
                    <a
                      href={item.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {item.label}
                      {hasChildren && (
                        <ChevronDown
                          className={cn(
                            "w-3.5 h-3.5 transition-transform duration-150",
                            openDropdown === item.id && "rotate-180"
                          )}
                        />
                      )}
                    </a>
                  ) : (
                    <Link to={item.path || "/"} className={linkClass}>
                      {item.label}
                      {hasChildren && (
                        <ChevronDown
                          className={cn(
                            "w-3.5 h-3.5 transition-transform duration-150",
                            openDropdown === item.id && "rotate-180"
                          )}
                        />
                      )}
                    </Link>
                  )}

                  {hasChildren && openDropdown === item.id && (
                    <div className="absolute top-full left-0 pt-1.5 animate-fade-in">
                      <div className="bg-card rounded-xl shadow-lg border border-border py-1.5 min-w-[210px]">
                        {item.visibleChildren.map((child) => {
                          const childExternal = /^https?:\/\//i.test(child.path);
                          const childClass = cn(
                            "block px-4 py-2 text-sm transition-colors whitespace-nowrap",
                            location.pathname === child.path
                              ? "text-primary font-semibold bg-primary-light/60"
                              : "text-foreground hover:bg-muted hover:text-primary"
                          );
                          return childExternal ? (
                            <a
                              key={child.id}
                              href={child.path}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setOpenDropdown(null)}
                              className={childClass}
                            >
                              {child.label}
                            </a>
                          ) : (
                            <Link
                              key={child.id}
                              to={child.path}
                              onClick={() => setOpenDropdown(null)}
                              className={childClass}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Zone 3: Single primary CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link to="/ppdb" className="btn-primary text-sm">
              Daftar PPDB
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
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
          <div className="lg:hidden pb-4 pt-2 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-1">
              <Link
                to="/"
                className={cn(
                  "px-4 py-2.5 text-sm font-medium rounded-lg transition-colors",
                  location.pathname === "/" ? "text-primary bg-primary-light" : "text-foreground hover:bg-muted"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                Beranda
              </Link>
              {visibleNavigation.map((item) => {
                const hasChildren = item.visibleChildren.length > 0;
                return (
                  <div key={item.id}>
                    <Link
                      to={item.path || "/"}
                      className={cn(
                        "flex items-center justify-between px-4 py-2.5 text-sm font-medium rounded-lg transition-colors",
                        isActive(item.path, item.visibleChildren)
                          ? "text-primary bg-primary-light"
                          : "text-foreground hover:bg-muted"
                      )}
                      onClick={() => !hasChildren && setMobileMenuOpen(false)}
                    >
                      {item.label}
                      {hasChildren && <ChevronDown className="w-4 h-4" />}
                    </Link>
                    {hasChildren && (
                      <div className="ml-4 mt-0.5 space-y-0.5 border-l border-border pl-3">
                        {item.visibleChildren.map((child) => (
                          <Link
                            key={child.id}
                            to={child.path}
                            className="block px-3 py-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              <Link
                to="/ppdb"
                className="btn-primary text-center mt-2"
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
