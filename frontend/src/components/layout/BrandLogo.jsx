import Image from "next/image";
import Link from "next/link";

/**
 * Reusable BrandLogo component supporting light/dark variants and responsive sizing.
 */
export default function BrandLogo({ variant = "dark", className = "", imgClassName = "h-12 md:h-14 lg:h-16", width = 260, height = 75 }) {
  const logoSrc = variant === "light" ? "/logos/revorg-logo-white.png" : "/logos/revorg-logo-dark.png";

  return (
    <Link href="/" className={`inline-flex items-center select-none ${className}`} aria-label="REVORG Home">
      <div className={`relative ${imgClassName} w-auto flex items-center justify-start`}>
        <Image
          src={logoSrc}
          alt="REVORG – More Than Merchandise"
          title="REVORG – More Than Merchandise"
          width={width}
          height={height}
          priority
          className="h-full w-auto object-contain"
        />
      </div>
    </Link>
  );
}
