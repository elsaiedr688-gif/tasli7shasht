// حط الدومين بتاعك هنا لما تحدده (مثال: "https://yourdomain.com")
// ولو سبته فاضي، هياخد قيمة NEXT_PUBLIC_SITE_URL أو يرجع لـ localhost وقت التطوير
export const SITE_DOMAIN =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export function getCanonicalUrl(path: string = "/"): string {
  const cleanDomain = SITE_DOMAIN.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanDomain}${cleanPath === "/" ? "" : cleanPath}/`;
}
