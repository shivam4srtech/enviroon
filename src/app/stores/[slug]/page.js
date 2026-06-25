import { notFound } from "next/navigation";
import SingleStorePage from "@/components/SingleStorePage";
import { getStore } from "@/lib/backend";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getStore(slug);
  if (!data) return {};
  return {
    title: data.store.meta_title || `${data.store.name} Coupons & Promo Codes`,
    description: data.store.meta_description || data.store.short_description,
  };
}

export default async function StorePage({ params }) {
  const { slug } = await params;
  const data = await getStore(slug);
  if (!data) notFound();
  return <SingleStorePage {...data} />;
}
