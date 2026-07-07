import { notFound } from "next/navigation";
import SingleStorePage from "@/components/SingleStorePage";
import { getStore } from "@/lib/backend";
import { buildStoreMetaDescription, buildStoreMetaTitle } from "@/lib/storeSeo";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getStore(slug);
  if (!data) return {};
  return {
    title: data.store.meta_title || buildStoreMetaTitle(data.store.name),
    description: data.store.meta_description || buildStoreMetaDescription({ storeName: data.store.name }) || data.store.short_description,
  };
}

export default async function StorePage({ params }) {
  const { slug } = await params;
  const data = await getStore(slug);
  if (!data) notFound();
  return <SingleStorePage {...data} />;
}
