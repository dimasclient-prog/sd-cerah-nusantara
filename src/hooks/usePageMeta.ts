import { useSchoolMock } from "@/context/SchoolMockContext";

export function usePageMeta(path: string, fallbackTitle: string, fallbackDescription: string) {
  const { pages } = useSchoolMock();
  const page = pages.find((p) => p.path === path);

  return {
    page,
    title: page?.title?.trim() || fallbackTitle,
    description: page?.description?.trim() || fallbackDescription,
  };
}
