import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  NewsArticle,
  GalleryImage,
  MockUser,
  SchoolSettings,
  PPDBSubmission,
  MenuItemConfig,
  StudentGradeStat,
  StaffRecord,
  FacilityItem,
  CalendarEventItem,
  ExtracurricularItem,
  OtherActivityItem,
  SchoolPage,
  HeroSliderConfig,
  INITIAL_NEWS,
  INITIAL_GALLERY,
  INITIAL_USERS,
  INITIAL_MENU_ITEMS,
  INITIAL_STUDENT_STATS,
  INITIAL_STAFF_MEMBERS,
  INITIAL_FACILITIES,
  INITIAL_CALENDAR_EVENTS,
  INITIAL_EXTRACURRICULARS,
  INITIAL_OTHER_ACTIVITIES,
  INITIAL_PAGES,
  INITIAL_HERO_CONFIG,
  DEFAULT_SETTINGS,
} from '@/data/mockSchoolData';

interface SchoolMockContextType {
  news: NewsArticle[];
  gallery: GalleryImage[];
  users: MockUser[];
  settings: SchoolSettings;
  ppdbSubmissions: PPDBSubmission[];
  menuItems: MenuItemConfig[];
  studentStats: StudentGradeStat[];
  staffMembers: StaffRecord[];
  facilities: FacilityItem[];
  academicCalendar: CalendarEventItem[];
  extracurriculars: ExtracurricularItem[];
  otherActivities: OtherActivityItem[];
  pages: SchoolPage[];
  heroConfig: HeroSliderConfig;
  addNews: (article: Omit<NewsArticle, 'id' | 'slug' | 'created_at' | 'updated_at'>) => void;
  updateNews: (id: string, updates: Partial<NewsArticle>) => void;
  deleteNews: (id: string) => void;
  addGallery: (item: Omit<GalleryImage, 'id' | 'created_at' | 'updated_at'>) => void;
  updateGallery: (id: string, updates: Partial<GalleryImage>) => void;
  deleteGallery: (id: string) => void;
  addPage: (page: Omit<SchoolPage, 'id' | 'updated_at'>) => SchoolPage;
  updatePage: (id: string, updates: Partial<SchoolPage>) => void;
  deletePage: (id: string) => void;
  updateHeroConfig: (config: HeroSliderConfig) => void;
  resetHeroConfig: () => void;
  toggleUserAdmin: (userId: string) => void;
  updateSettings: (updates: Partial<SchoolSettings>) => void;
  updateMenuItems: (items: MenuItemConfig[]) => void;
  resetMenuItems: () => void;
  updateStudentStats: (stats: StudentGradeStat[]) => void;
  updateStaffMembers: (items: StaffRecord[]) => void;
  updateFacilities: (items: FacilityItem[]) => void;
  updateAcademicCalendar: (items: CalendarEventItem[]) => void;
  updateExtracurriculars: (items: ExtracurricularItem[]) => void;
  updateOtherActivities: (items: OtherActivityItem[]) => void;
  submitPPDB: (data: Omit<PPDBSubmission, 'id' | 'registrationNumber' | 'submittedAt' | 'status'>) => PPDBSubmission;
  updatePPDBSubmissionStatus: (id: string, status: PPDBSubmission['status']) => void;
  deletePPDBSubmission: (id: string) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'sd_cerah_nusantara_mockup_v1';

interface StoredMockState {
  news: NewsArticle[];
  gallery: GalleryImage[];
  users: MockUser[];
  settings: SchoolSettings;
  ppdbSubmissions: PPDBSubmission[];
  menuItems: MenuItemConfig[];
  studentStats: StudentGradeStat[];
  staffMembers: StaffRecord[];
  facilities: FacilityItem[];
  academicCalendar: CalendarEventItem[];
  extracurriculars: ExtracurricularItem[];
  otherActivities: OtherActivityItem[];
  pages: SchoolPage[];
  heroConfig: HeroSliderConfig;
  advertorialSeeded?: boolean;
}

function loadInitialState(): StoredMockState {
  const defaultAdvertorials = INITIAL_NEWS.filter((n) => n.category === 'Advertorial');
  const defaultAdvertorialPage = INITIAL_PAGES.find((p) => p.path === '/advertorial');

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredMockState>;
      const existingNews = parsed.news?.length ? parsed.news : INITIAL_NEWS;
      const hasAdvertorial = existingNews.some((n) => n.category === 'Advertorial');
      const seededNews =
        !parsed.advertorialSeeded && !hasAdvertorial
          ? [...existingNews, ...defaultAdvertorials]
          : existingNews;

      const existingPages = parsed.pages?.length ? parsed.pages : INITIAL_PAGES;
      const seededPages =
        defaultAdvertorialPage && !existingPages.some((p) => p.path === '/advertorial')
          ? [...existingPages, defaultAdvertorialPage]
          : existingPages;

      return {
        news: seededNews,
        gallery: parsed.gallery?.length ? parsed.gallery : INITIAL_GALLERY,
        users: parsed.users?.length ? parsed.users : INITIAL_USERS,
        settings: parsed.settings ? { ...DEFAULT_SETTINGS, ...parsed.settings } : DEFAULT_SETTINGS,
        ppdbSubmissions: parsed.ppdbSubmissions ?? [],
        menuItems: parsed.menuItems?.length ? parsed.menuItems : INITIAL_MENU_ITEMS,
        studentStats: parsed.studentStats?.length ? parsed.studentStats : INITIAL_STUDENT_STATS,
        staffMembers: parsed.staffMembers?.length ? parsed.staffMembers : INITIAL_STAFF_MEMBERS,
        facilities: parsed.facilities?.length ? parsed.facilities : INITIAL_FACILITIES,
        academicCalendar: parsed.academicCalendar?.length
          ? parsed.academicCalendar
          : INITIAL_CALENDAR_EVENTS,
        extracurriculars: parsed.extracurriculars?.length
          ? parsed.extracurriculars.map((item) => {
              const fallback = INITIAL_EXTRACURRICULARS.find((def) => def.id === item.id);
              return {
                ...item,
                imageUrl: item.imageUrl || fallback?.imageUrl || INITIAL_EXTRACURRICULARS[0]?.imageUrl,
              };
            })
          : INITIAL_EXTRACURRICULARS,
        otherActivities: parsed.otherActivities?.length
          ? parsed.otherActivities
          : INITIAL_OTHER_ACTIVITIES,
        pages: seededPages,
        heroConfig: parsed.heroConfig?.slides?.length
          ? { ...INITIAL_HERO_CONFIG, ...parsed.heroConfig }
          : INITIAL_HERO_CONFIG,
        advertorialSeeded: true,
      };
    }
  } catch {
    // Fallback to initial defaults if storage is unavailable
  }
  return {
    news: INITIAL_NEWS,
    gallery: INITIAL_GALLERY,
    users: INITIAL_USERS,
    settings: DEFAULT_SETTINGS,
    ppdbSubmissions: [],
    menuItems: INITIAL_MENU_ITEMS,
    studentStats: INITIAL_STUDENT_STATS,
    staffMembers: INITIAL_STAFF_MEMBERS,
    facilities: INITIAL_FACILITIES,
    academicCalendar: INITIAL_CALENDAR_EVENTS,
    extracurriculars: INITIAL_EXTRACURRICULARS,
    otherActivities: INITIAL_OTHER_ACTIVITIES,
    pages: INITIAL_PAGES,
    heroConfig: INITIAL_HERO_CONFIG,
    advertorialSeeded: true,
  };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 60);
}

const SchoolMockContext = createContext<SchoolMockContextType | undefined>(undefined);

export function SchoolMockProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoredMockState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in mockup mode
    }
  }, [state]);

  const addNews: SchoolMockContextType['addNews'] = (article) => {
    const now = new Date().toISOString();
    const id = `news-${Date.now()}`;
    const baseSlug = slugify(article.title) || id;
    const newArticle: NewsArticle = {
      ...article,
      id,
      slug: `${baseSlug}-${Date.now().toString().slice(-4)}`,
      created_at: now,
      updated_at: now,
    };
    setState((prev) => ({ ...prev, news: [newArticle, ...prev.news] }));
  };

  const updateNews: SchoolMockContextType['updateNews'] = (id, updates) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      news: prev.news.map((item) =>
        item.id === id ? { ...item, ...updates, updated_at: now } : item
      ),
    }));
  };

  const deleteNews: SchoolMockContextType['deleteNews'] = (id) => {
    setState((prev) => ({
      ...prev,
      news: prev.news.filter((item) => item.id !== id),
    }));
  };

  const addGallery: SchoolMockContextType['addGallery'] = (item) => {
    const now = new Date().toISOString();
    const newImage: GalleryImage = {
      ...item,
      id: `gal-${Date.now()}`,
      created_at: now,
      updated_at: now,
    };
    setState((prev) => ({ ...prev, gallery: [newImage, ...prev.gallery] }));
  };

  const updateGallery: SchoolMockContextType['updateGallery'] = (id, updates) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      gallery: prev.gallery.map((item) =>
        item.id === id ? { ...item, ...updates, updated_at: now } : item
      ),
    }));
  };

  const deleteGallery: SchoolMockContextType['deleteGallery'] = (id) => {
    setState((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((item) => item.id !== id),
    }));
  };

  const addPage: SchoolMockContextType['addPage'] = (page) => {
    const now = new Date().toISOString();
    const id = `page-${Date.now()}`;
    const cleanSlug = slugify(page.slug || page.title) || id;
    const newPage: SchoolPage = {
      ...page,
      id,
      slug: cleanSlug,
      path: page.path || `/halaman/${cleanSlug}`,
      updated_at: now,
    };
    setState((prev) => ({ ...prev, pages: [...prev.pages, newPage] }));
    return newPage;
  };

  const updatePage: SchoolMockContextType['updatePage'] = (id, updates) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      pages: prev.pages.map((item) =>
        item.id === id ? { ...item, ...updates, updated_at: now } : item
      ),
    }));
  };

  const deletePage: SchoolMockContextType['deletePage'] = (id) => {
    setState((prev) => ({
      ...prev,
      pages: prev.pages.filter((item) => item.id !== id || item.is_system),
    }));
  };

  const updateHeroConfig: SchoolMockContextType['updateHeroConfig'] = (heroConfig) => {
    setState((prev) => ({ ...prev, heroConfig }));
  };

  const resetHeroConfig = () => {
    setState((prev) => ({ ...prev, heroConfig: INITIAL_HERO_CONFIG }));
  };

  const toggleUserAdmin: SchoolMockContextType['toggleUserAdmin'] = (userId) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.user_id === userId ? { ...u, is_admin: !u.is_admin } : u
      ),
    }));
  };

  const updateSettings: SchoolMockContextType['updateSettings'] = (updates) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...updates },
    }));
  };

  const updateMenuItems: SchoolMockContextType['updateMenuItems'] = (items) => {
    setState((prev) => ({
      ...prev,
      menuItems: items,
    }));
  };

  const resetMenuItems = () => {
    setState((prev) => ({
      ...prev,
      menuItems: INITIAL_MENU_ITEMS,
    }));
  };

  const updateStudentStats: SchoolMockContextType['updateStudentStats'] = (studentStats) => {
    setState((prev) => ({ ...prev, studentStats }));
  };

  const updateStaffMembers: SchoolMockContextType['updateStaffMembers'] = (staffMembers) => {
    setState((prev) => ({ ...prev, staffMembers }));
  };

  const updateFacilities: SchoolMockContextType['updateFacilities'] = (facilities) => {
    setState((prev) => ({ ...prev, facilities }));
  };

  const updateAcademicCalendar: SchoolMockContextType['updateAcademicCalendar'] = (
    academicCalendar
  ) => {
    setState((prev) => ({ ...prev, academicCalendar }));
  };

  const updateExtracurriculars: SchoolMockContextType['updateExtracurriculars'] = (
    extracurriculars
  ) => {
    setState((prev) => ({ ...prev, extracurriculars }));
  };

  const updateOtherActivities: SchoolMockContextType['updateOtherActivities'] = (
    otherActivities
  ) => {
    setState((prev) => ({ ...prev, otherActivities }));
  };

  const submitPPDB: SchoolMockContextType['submitPPDB'] = (data) => {
    const submission: PPDBSubmission = {
      ...data,
      id: `ppdb-${Date.now()}`,
      registrationNumber: `PPDB-2026-${String(state.ppdbSubmissions.length + 101).padStart(4, '0')}`,
      submittedAt: new Date().toISOString(),
      status: 'Menunggu Verifikasi',
    };
    setState((prev) => ({
      ...prev,
      ppdbSubmissions: [submission, ...prev.ppdbSubmissions],
    }));
    return submission;
  };

  const updatePPDBSubmissionStatus: SchoolMockContextType['updatePPDBSubmissionStatus'] = (
    id,
    status
  ) => {
    setState((prev) => ({
      ...prev,
      ppdbSubmissions: prev.ppdbSubmissions.map((item) =>
        item.id === id ? { ...item, status } : item
      ),
    }));
  };

  const deletePPDBSubmission: SchoolMockContextType['deletePPDBSubmission'] = (id) => {
    setState((prev) => ({
      ...prev,
      ppdbSubmissions: prev.ppdbSubmissions.filter((item) => item.id !== id),
    }));
  };

  const resetDemoData = () => {
    const fresh: StoredMockState = {
      news: INITIAL_NEWS,
      gallery: INITIAL_GALLERY,
      users: INITIAL_USERS,
      settings: DEFAULT_SETTINGS,
      ppdbSubmissions: [],
      menuItems: INITIAL_MENU_ITEMS,
      studentStats: INITIAL_STUDENT_STATS,
      staffMembers: INITIAL_STAFF_MEMBERS,
      facilities: INITIAL_FACILITIES,
      academicCalendar: INITIAL_CALENDAR_EVENTS,
      extracurriculars: INITIAL_EXTRACURRICULARS,
      otherActivities: INITIAL_OTHER_ACTIVITIES,
      pages: INITIAL_PAGES,
      heroConfig: INITIAL_HERO_CONFIG,
    };
    setState(fresh);
  };

  return (
    <SchoolMockContext.Provider
      value={{
        news: state.news,
        gallery: state.gallery,
        users: state.users,
        settings: state.settings,
        ppdbSubmissions: state.ppdbSubmissions,
        menuItems: state.menuItems,
        studentStats: state.studentStats,
        staffMembers: state.staffMembers,
        facilities: state.facilities,
        academicCalendar: state.academicCalendar,
        extracurriculars: state.extracurriculars,
        otherActivities: state.otherActivities,
        pages: state.pages,
        heroConfig: state.heroConfig,
        addNews,
        updateNews,
        deleteNews,
        addGallery,
        updateGallery,
        deleteGallery,
        addPage,
        updatePage,
        deletePage,
        updateHeroConfig,
        resetHeroConfig,
        toggleUserAdmin,
        updateSettings,
        updateMenuItems,
        resetMenuItems,
        updateStudentStats,
        updateStaffMembers,
        updateFacilities,
        updateAcademicCalendar,
        updateExtracurriculars,
        updateOtherActivities,
        submitPPDB,
        updatePPDBSubmissionStatus,
        deletePPDBSubmission,
        resetDemoData,
      }}
    >
      {children}
    </SchoolMockContext.Provider>
  );
}

export function useSchoolMock() {
  const ctx = useContext(SchoolMockContext);
  if (!ctx) {
    throw new Error('useSchoolMock must be used within SchoolMockProvider');
  }
  return ctx;
}
