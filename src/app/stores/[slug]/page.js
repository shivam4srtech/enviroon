import { notFound } from "next/navigation";
import SingleStorePage from "@/components/SingleStorePage";
import { getStore } from "@/lib/backend";
import { withIndexableMetadata } from "@/lib/seo";
import { buildStoreMetaDescription, buildStoreMetaTitle } from "@/lib/storeSeo";
import { storeSubdomainUrl } from "@/lib/storeUrls";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getStore(slug);
  if (!data) return {};
  return withIndexableMetadata({
    title: data.store.meta_title || buildStoreMetaTitle(data.store.name),
    description: data.store.meta_description || buildStoreMetaDescription({ storeName: data.store.name }) || data.store.short_description,
    alternates: {
      canonical: storeSubdomainUrl(slug),
    },
    openGraph: {
      url: storeSubdomainUrl(slug),
    },
  });
}

export default async function StorePage({ params }) {
  const { slug } = await params;
  const data = await getStore(slug);
  if (!data) notFound();
  return <SingleStorePage {...data} />;
}
