import Link from "next/link";

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  icon,
  iconPosition = "right",
  disabled = false,
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-[#0b351e] text-[#faf6ee] hover:bg-[#145a32] active:scale-[0.98] shadow-sm",
    secondary:
      "border border-[#0b351e] text-[#0b351e] hover:bg-[#0b351e]/5 active:scale-[0.98]",
    outlineLight:
      "border border-[#faf6ee]/60 text-[#faf6ee] hover:bg-white/10 active:scale-[0.98]",
    accent:
      "bg-[#c5b99f] text-[#0b351e] hover:bg-[#d8cdb5] font-semibold active:scale-[0.98]",
    ghost:
      "text-[#0b351e] hover:bg-black/5 active:scale-[0.98]",
  };

  const sizes = {
    sm: "text-xs px-3.5 py-1.5 gap-1.5",
    md: "text-xs md:text-sm px-5 py-2.5 gap-2",
    lg: "text-sm md:text-base px-6 py-3 gap-2.5",
  };

  const combinedClasses = `${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  if (href && !onClick) {
    return (
      <Link href={href} className={combinedClasses}>
        {icon && iconPosition === "left" && <span className="inline-flex shrink-0">{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === "right" && <span className="inline-flex shrink-0">{icon}</span>}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={combinedClasses}>
      {icon && iconPosition === "left" && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="inline-flex shrink-0">{icon}</span>}
    </button>
  );
}
