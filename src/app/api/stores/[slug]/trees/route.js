import { incrementStoreTrees } from "@/lib/backend";

export const runtime = "nodejs";

export async function POST(_request, { params }) {
  const { slug } = await params;

  try {
    const data = await incrementStoreTrees(slug);
    if (!data) {
      return Response.json({ error: "Store not found." }, { status: 404 });
    }
    return Response.json({ data });
  } catch (error) {
    console.error("Unable to increment store trees:", error);
    return Response.json({ error: "Unable to update trees planted." }, { status: 500 });
  }
}
