import { revalidatePath, revalidateTag } from "next/cache";

export const runtime = "nodejs";

function isAuthorized(request) {
  const header = request.headers.get("authorization") || "";
  if (!header.startsWith("Basic ")) return false;

  const username =
    process.env.BACKEND_ADMIN_USERNAME ||
    process.env.ADMIN_USERNAME ||
    "admin";
  const password =
    process.env.BACKEND_ADMIN_PASSWORD ||
    process.env.ADMIN_PASSWORD ||
    "change-this-password";
  const expected = Buffer.from(`${username}:${password}`).toString("base64");

  return header.slice(6).trim() === expected;
}

export async function POST(request) {
  if (!isAuthorized(request)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  revalidateTag("sitemap");
  revalidatePath("/sitemap.xml");

  const slug = typeof body.slug === "string" ? body.slug.trim() : "";
  if (slug) {
    revalidatePath(`/stores/${slug}`);
  }

  return Response.json({ revalidated: true, at: new Date().toISOString() });
}
