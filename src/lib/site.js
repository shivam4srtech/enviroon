export function withoutTrailingSlash(value) {
  return value.replace(/\/+$/, "");
}

function withProtocol(value) {
  if (/^https?:\/\//i.test(value)) return value;
  return `https://${value}`;
}

function publicDomainUrl() {
  const domain = (
    process.env.NEXT_PUBLIC_FRONTEND_BASE_DOMAIN ||
    process.env.FRONTEND_BASE_DOMAIN ||
    ""
  )
    .replace(/^www\./, "")
    .replace(/\/+$/, "");

  if (!domain || domain === "localhost" || domain === "127.0.0.1") return "";
  return `https://${domain}`;
}

const configuredSiteUrl = withoutTrailingSlash(
  process.env.NEXT_PUBLIC_APP_URL ||
    process.env.APP_URL ||
    (process.env.VERCEL_URL ? withProtocol(process.env.VERCEL_URL) : "http://localhost:3000"),
);

// Prefer the public hostname already used for store subdomains so sitemap/canonical
// URLs never expose an internal IP:port listen address from APP_URL.
export const siteUrl = publicDomainUrl() || configuredSiteUrl;

export function siteAssetUrl(path) {
  if (!path || /^https?:\/\//i.test(path)) return path;
  return new URL(path, `${siteUrl}/`).toString();
}
