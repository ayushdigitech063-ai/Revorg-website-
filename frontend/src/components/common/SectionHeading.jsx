export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  className = "",
  light = false,
}) {
  return (
    <div className={`mb-10 ${centered ? "text-center" : "text-left"} ${className}`}>
      {/* Decorative subtle accent bar */}
      <div className={`flex items-center ${centered ? "justify-center" : "justify-start"} gap-2 mb-2`}>
        <div className={`h-[1px] w-6 ${light ? "bg-[#c5b99f]/60" : "bg-[#0b351e]/40"}`} />
        <span className={`text-[11px] font-semibold tracking-[0.2em] uppercase ${light ? "text-[#c5b99f]" : "text-[#0b351e]/80"}`}>
          REVORG
        </span>
        <div className={`h-[1px] w-6 ${light ? "bg-[#c5b99f]/60" : "bg-[#0b351e]/40"}`} />
      </div>

      <h2
        className={`text-2xl md:text-3xl lg:text-4xl font-serif tracking-tight ${
          light ? "text-[#faf6ee]" : "text-[#0b351e]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 text-xs md:text-sm max-w-xl mx-auto font-sans ${
            light ? "text-[#faf6ee]/75" : "text-[#77766d]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
