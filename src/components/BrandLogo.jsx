import Image from "next/image";

const SIZES = {
  sm: { box: "w-9 h-9", px: 36 },
  md: { box: "w-10 h-10", px: 40 },
  lg: { box: "w-12 h-12", px: 48 },
};

export default function BrandLogo({ size = "md", className = "", priority = false }) {
  const { box, px } = SIZES[size] || SIZES.md;

  return (
    <span
      className={`relative ${box} flex-shrink-0 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 ${className}`}
    >
      <Image
        src="/brand/logo-mark.png"
        alt="Enviroon"
        width={px}
        height={px}
        priority={priority}
        className="object-contain p-1"
      />
    </span>
  );
}
