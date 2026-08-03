export default function AboutStrAside({
  storeName = "IUGA",
  description = "",
  sections = {},
  categories = [],
  acceptedPaymentMethods = [],
  contact = "",
}) {
  const categoryNames = categories
    .map((category) => category?.name || category)
    .filter(Boolean);

  const paymentMethods = acceptedPaymentMethods.filter(Boolean);

  const about =
    sections.about?.text ||
    sections.about?.paragraphs?.[0] ||
    description ||
    `${storeName} offers verified savings through Enviroon.`;

  return (
    <div className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 shadow-sm w-full text-left">
      <div className="space-y-2">
        <h3 className="text-lg font-bold text-stone-900 tracking-tight">About {storeName}</h3>
        <p className="text-xs sm:text-sm text-stone-600 font-medium leading-relaxed">{about}</p>
        {contact ? (
          <p className="text-xs sm:text-sm text-stone-500 font-medium leading-relaxed pt-1">{contact}</p>
        ) : null}
      </div>

      <div className="pt-5 space-y-4">
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-stone-900 tracking-tight">Categories</h4>
          <p className="text-xs sm:text-sm text-[var(--color-primary-green)] font-bold hover:underline cursor-pointer inline-block">
            {categoryNames.join(", ") || "Uncategorized"}
          </p>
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
