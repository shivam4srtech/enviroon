export function withoutTrailingSlash(value) {
  return value.replace(/\/+$/, "");
}

function withProtocol(value) {
  if (/^https?:\/\//i.test(value)) return value;
  return `https://${value}`;
}

export const siteUrl = withoutTrailingSlash(
  process.env.NEXT_PUBLIC_APP_URL ||
    process.env.APP_URL ||
    (process.env.VERCEL_URL ? withProtocol(process.env.VERCEL_URL) : "http://localhost:3000"),
);

export function siteAssetUrl(path) {
  if (!path || /^https?:\/\//i.test(path)) return path;
  return new URL(path, `${siteUrl}/`).toString();
}
