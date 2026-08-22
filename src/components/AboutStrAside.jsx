import Link from "next/link";
import { mainSitePath } from "@/lib/mainSiteUrls";

export default function AboutStrAside({
  storeName = "IUGA",
  sections = {},
  categories = [],
  acceptedPaymentMethods = [],
  contact = "",
}) {
  const categoryItems = categories
    .map((category) => {
      if (!category) return null;
      if (typeof category === "string") return { name: category, slug: "" };
      return { name: category.name, slug: category.slug };
    })
    .filter((category) => category?.name);

  const paymentMethods = acceptedPaymentMethods.filter(Boolean);

  const aboutParagraphs = (sections.about?.paragraphs || []).filter(Boolean);
  const about =
    aboutParagraphs.length
      ? aboutParagraphs
      : sections.about?.text
        ? [sections.about.text]
        : [`${storeName} offers verified savings through Enviroon.`];

  return (
    <div className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 shadow-sm w-full text-left">
      <div className="space-y-2">
        <h3 className="text-lg font-bold text-stone-900 tracking-tight">About {storeName}</h3>
        {about.map((paragraph, index) => (
          <p key={`about-${index}`} className="text-xs sm:text-sm text-stone-600 font-medium leading-relaxed whitespace-pre-wrap">
            {paragraph}
          </p>
        ))}
        {contact ? (
          <p className="text-xs sm:text-sm text-stone-500 font-medium leading-relaxed pt-1">{contact}</p>
        ) : null}
      </div>

      <div className="pt-5 space-y-4">
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-stone-900 tracking-tight">Categories</h4>
          {categoryItems.length ? (
            <div className="flex flex-wrap gap-x-1 gap-y-1">
              {categoryItems.map((category, index) => (
                <span key={category.slug || category.name} className="inline-flex items-center">
                  {category.slug ? (
                    <Link
                      href={mainSitePath(`/category/${category.slug}`)}
                      className="text-xs sm:text-sm text-[var(--color-primary-green)] font-bold hover:underline"
                    >
                      {category.name}
                    </Link>
                  ) : (
                    <span className="text-xs sm:text-sm text-[var(--color-primary-green)] font-bold">
                      {category.name}
                    </span>
                  )}
                  {index < categoryItems.length - 1 ? (
                    <span className="text-xs sm:text-sm text-stone-400 font-bold ml-1">,</span>
                  ) : null}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs sm:text-sm text-stone-500 font-medium">Uncategorized</p>
          )}
        </div>

        {paymentMethods.length > 0 ? (
          <div className="space-y-2 pt-1">
            <h4 className="text-xs font-bold text-stone-900 tracking-tight">Payment Methods</h4>
            <div className="grid grid-cols-4 gap-2">
              {paymentMethods.map((methodName, index) => {
                const label = String(methodName).replace(/-/g, " ");
                return (
                  <div
                    key={`${label}-${index}`}
                    className="h-9 border border-stone-200/70 rounded-lg bg-white flex items-center justify-center p-1 shadow-2xs hover:border-stone-300 transition-colors"
                    title={label}
                  >
                    <span className="text-[9px] font-bold uppercase text-stone-600">{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
