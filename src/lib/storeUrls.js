function hostnameFromUrl(value) {
  try {
    return new URL(value).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

const publicAppUrl = process.env.NEXT_PUBLIC_APP_URL || "";
const publicBaseDomain =
  process.env.NEXT_PUBLIC_FRONTEND_BASE_DOMAIN ||
  hostnameFromUrl(publicAppUrl);

export function storeSubdomainUrl(slug) {
  if (!slug) return "/stores";

  if (!publicBaseDomain || publicBaseDomain === "localhost" || publicBaseDomain === "127.0.0.1") {
    return `/stores/${slug}`;
  }

  return `https://${slug}.${publicBaseDomain}/`;
}
