export const SITE_DOMAIN =
  process.env.NEXT_PUBLIC_SITE_URL || "https://tasli7shasht.com";
export function getCanonicalUrl(path: string = "/"): string {
  const cleanDomain = SITE_DOMAIN.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanDomain}${cleanPath === "/" ? "" : cleanPath}/`;
}
