import { notFound } from "next/navigation";
import CategoryCoupon from "@/components/CategoryCoupon";
import CategoryHero from "@/components/CategoryHero";
import { getCategory } from "@/lib/backend";
import { withIndexableMetadata } from "@/lib/seo";
import { mainSitePath } from "@/lib/mainSiteUrls";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getCategory(slug);
  return data
    ? withIndexableMetadata({
        title: `${data.category.name} Coupons`,
        description: data.category.description,
        alternates: {
          canonical: mainSitePath(`/category/${slug}`),
        },
      })
    : {};
}

export default async function CouponCategoryPage({ params }) {
  const { slug } = await params;
  const data = await getCategory(slug);
  if (!data) notFound();
  return <><CategoryHero categoryTitle={data.category.name} /><CategoryCoupon category={data.category} coupons={data.coupons} stores={data.stores} /></>;
}
