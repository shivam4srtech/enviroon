import { env } from "../config/env.js";

function frontendBaseUrl() {
  const configured = (
    process.env.FRONTEND_URL ||
    process.env.FRONTEND_BASE_DOMAIN ||
    ""
  )
    .replace(/\/+$/, "")
    .replace(/^www\./, "");

  if (!configured) return "https://enviroon.com";
  if (/^https?:\/\//i.test(configured)) return configured.replace(/\/+$/, "");
  return `https://${configured}`;
}

function authorizationHeader() {
  const token = Buffer.from(`${env.admin.username}:${env.admin.password}`).toString("base64");
  return `Basic ${token}`;
}

export function revalidateFrontendSitemap({ slug } = {}) {
  const url = `${frontendBaseUrl()}/api/revalidate`;
  const payload = slug ? JSON.stringify({ slug }) : "{}";

  fetch(url, {
    method: "POST",
    headers: {
      Authorization: authorizationHeader(),
      "Content-Type": "application/json",
    },
    body: payload,
  }).catch((error) => {
    console.error("Frontend sitemap revalidation failed:", error);
  });
}
