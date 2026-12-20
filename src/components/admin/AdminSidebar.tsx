import { useState } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Newspaper,
  Image,
  FileText,
  Upload,
  Menu,
  Users,
  Building2,
  CalendarRange,
  LogOut,
  Home,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Phone,
  GraduationCap,
  UserCheck,
  School,
  ClipboardCheck,
  CalendarDays,
  Trophy,
  Sparkles,
  SlidersHorizontal,
  Megaphone,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { useSchoolMock } from '@/context/SchoolMockContext';
import { SchoolLogo } from '@/components/SchoolLogo';

const mainMenuItems = [
  { path: '/manage', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { path: '/manage/berita', label: 'Berita', icon: Newspaper },
  { path: '/manage/advertorial', label: 'Advertorial', icon: Megaphone },
  { path: '/manage/galeri', label: 'Galeri', icon: Image },
  { path: '/manage/halaman', label: 'Halaman', icon: FileText },
  { path: '/manage/hero', label: 'Hero Slider', icon: SlidersHorizontal },
  { path: '/manage/media', label: 'Media', icon: Upload },
  { path: '/manage/menu', label: 'Menu', icon: Menu },
  { path: '/manage/pengguna', label: 'Pengguna', icon: Users },
];

const dataSekolahSubItems = [
  { tab: 'kontak', label: 'Kontak', icon: Phone },
  { tab: 'siswa', label: 'Jumlah Siswa', icon: GraduationCap },
  { tab: 'sdm', label: 'SDM & Tenaga Pendidik', icon: UserCheck },
  { tab: 'sarpras', label: 'Sarana Prasarana', icon: School },
];

const kegiatanSubItems = [
  { tab: 'ppdb', label: 'PPDB', icon: ClipboardCheck },
  { tab: 'kalender', label: 'Kalender Akademik', icon: CalendarDays },
  { tab: 'ekskul', label: 'Ekstra Kurikuler', icon: Trophy },
  { tab: 'lainnya', label: 'Lainnya', icon: Sparkles },
];

const AdminSidebar = () => {
  const location = useLocation();
  const { signOut } = useAuth();
  const { settings } = useSchoolMock();
  const [collapsed, setCollapsed] = useState(false);
  const [openGroups, setOpenGroups] = useState<{ dataSekolah: boolean; kegiatan: boolean }>({
    dataSekolah: true,
    kegiatan: true,
  });

  const searchParams = new URLSearchParams(location.search);
  const activeTab = searchParams.get('tab');
  const isDataSekolahRoute = location.pathname.startsWith('/manage/data-sekolah');
  const isKegiatanRoute = location.pathname.startsWith('/manage/kegiatan');

  const toggleGroup = (key: 'dataSekolah' | 'kegiatan') => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <aside
      className={cn(
        'bg-card border-r border-border min-h-screen sticky top-0 h-screen flex flex-col transition-all duration-300 shrink-0',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center gap-2 min-w-0">
            <SchoolLogo src={settings.logoUrl} alt={settings.schoolName} size="xs" />
            <span className="font-semibold text-foreground truncate">Admin Panel</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8"
          aria-label={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {mainMenuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )
            }
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!collapsed && <span className="font-medium">{item.label}</span>}
          </NavLink>
        ))}

        {/* Section Divider */}
        {!collapsed && (
          <div className="pt-3 pb-1 px-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
              Pengaturan
            </p>
          </div>
        )}

        {/* Group 1: Data Sekolah */}
        <div>
          {collapsed ? (
            <Link
              to="/manage/data-sekolah"
              title="Data Sekolah"
              className={cn(
                'flex items-center justify-center px-3 py-2.5 rounded-lg transition-colors',
                isDataSekolahRoute
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Building2 className="h-5 w-5 flex-shrink-0" />
            </Link>
          ) : (
            <>
              <button
                type="button"
                onClick={() => toggleGroup('dataSekolah')}
                className={cn(
                  'w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg transition-colors text-sm',
                  isDataSekolahRoute
                    ? 'bg-primary/10 text-primary font-semibold'
                    : 'text-foreground/85 hover:bg-muted'
                )}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Building2 className="h-5 w-5 flex-shrink-0" />
                  <span className="font-medium truncate">Data Sekolah</span>
                </span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 transition-transform',
                    openGroups.dataSekolah && 'rotate-180'
                  )}
                />
              </button>

              {openGroups.dataSekolah && (
                <div className="ml-4 mt-1 pl-3 border-l border-border space-y-0.5">
                  {dataSekolahSubItems.map((sub, idx) => {
                    const isSubActive =
                      isDataSekolahRoute && (activeTab === sub.tab || (!activeTab && idx === 0));
                    return (
                      <Link
                        key={sub.tab}
                        to={`/manage/data-sekolah?tab=${sub.tab}`}
                        className={cn(
                          'flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors',
                          isSubActive
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                        )}
                      >
                        <sub.icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{sub.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        {/* Group 2: Kegiatan */}
        <div>
          {collapsed ? (
            <Link
              to="/manage/kegiatan"
              title="Kegiatan & PPDB"
              className={cn(
                'flex items-center justify-center px-3 py-2.5 rounded-lg transition-colors',
                isKegiatanRoute
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <CalendarRange className="h-5 w-5 flex-shrink-0" />
            </Link>
          ) : (
            <>
              <button
                type="button"
                onClick={() => toggleGroup('kegiatan')}
                className={cn(
                  'w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg transition-colors text-sm',
                  isKegiatanRoute
                    ? 'bg-primary/10 text-primary font-semibold'
                    : 'text-foreground/85 hover:bg-muted'
                )}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <CalendarRange className="h-5 w-5 flex-shrink-0" />
                  <span className="font-medium truncate">Kegiatan</span>
                </span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 transition-transform',
                    openGroups.kegiatan && 'rotate-180'
                  )}
                />
              </button>

              {openGroups.kegiatan && (
                <div className="ml-4 mt-1 pl-3 border-l border-border space-y-0.5">
                  {kegiatanSubItems.map((sub, idx) => {
                    const isSubActive =
                      isKegiatanRoute && (activeTab === sub.tab || (!activeTab && idx === 0));
                    return (
                      <Link
                        key={sub.tab}
                        to={`/manage/kegiatan?tab=${sub.tab}`}
                        className={cn(
                          'flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors',
                          isSubActive
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                        )}
                      >
                        <sub.icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{sub.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-2 border-t border-border space-y-1">
        <NavLink
          to="/"
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-muted-foreground hover:bg-muted hover:text-foreground text-sm'
          )}
        >
          <Home className="h-5 w-5 flex-shrink-0" />
          {!collapsed && <span className="font-medium">Lihat Website</span>}
        </NavLink>
        <button
          onClick={signOut}
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-destructive hover:bg-destructive/10 w-full text-sm'
          )}
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          {!collapsed && <span className="font-medium">Keluar</span>}
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
