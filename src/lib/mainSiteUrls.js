function withoutTrailingSlash(value) {
  return String(value || "").replace(/\/+$/, "");
}

function hostnameFromUrl(value) {
  try {
    return new URL(value).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export const mainSiteUrl = withoutTrailingSlash(
  process.env.NEXT_PUBLIC_MAIN_SITE_URL ||
    (process.env.NEXT_PUBLIC_FRONTEND_BASE_DOMAIN
      ? `https://${process.env.NEXT_PUBLIC_FRONTEND_BASE_DOMAIN.replace(/^www\./, "")}`
      : "") ||
    (process.env.NEXT_PUBLIC_APP_URL ? `https://${hostnameFromUrl(process.env.NEXT_PUBLIC_APP_URL)}` : ""),
);

export function mainSitePath(path = "/") {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return mainSiteUrl ? `${mainSiteUrl}${cleanPath}` : cleanPath;
}
