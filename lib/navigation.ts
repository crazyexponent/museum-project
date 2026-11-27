export interface NavLink {
  label: string;
  href: string;
}

export const ROUTES = {
  home: "/",
  explore: "/explore",
  ar: "/ar",
  favorites: "/favorites",
  quiz: "/quiz",
  feedback: "/feedback",
  admin: "/admin",
  adminLogin: "/admin/login",
  adminQr: "/admin/qr",
  adminNewArtifact: "/admin/artifacts/new",
} as const;

export function artifactPath(id: string): string {
  return `/artifacts/${id}`;
}

export function adminEditPath(id: string): string {
  return `/admin/artifacts/${id}/edit`;
}

export function arPath(artifactId?: string): string {
  return artifactId ? `/ar?artifact=${encodeURIComponent(artifactId)}` : ROUTES.ar;
}

export function explorePath(params: { gallery?: string; q?: string } = {}): string {
  const search = new URLSearchParams();
  if (params.gallery) search.set("gallery", params.gallery);
  if (params.q) search.set("q", params.q);
  const query = search.toString();
  return query ? `${ROUTES.explore}?${query}` : ROUTES.explore;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Explore", href: ROUTES.explore },
  { label: "AR Guide", href: ROUTES.ar },
  { label: "Quiz", href: ROUTES.quiz },
  { label: "Feedback", href: ROUTES.feedback },
];

export const FOOTER_LINKS: { title: string; links: NavLink[] }[] = [
  {
    title: "Museum",
    links: [
      { label: "Explore the collection", href: ROUTES.explore },
      { label: "Favorites", href: ROUTES.favorites },
    ],
  },
  {
    title: "Experience",
    links: [
      { label: "AR Guide", href: ROUTES.ar },
      { label: "Knowledge quiz", href: ROUTES.quiz },
      { label: "Share feedback", href: ROUTES.feedback },
    ],
  },
  {
    title: "Staff",
    links: [{ label: "Admin sign in", href: ROUTES.adminLogin }],
  },
];
