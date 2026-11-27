import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function AdminStatCard({
  title,
  value,
  change,
  isPositive = true,
  icon: Icon,
  variant = "default",
}) {
  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E9E1D2] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#77766D] font-sans">
            {title}
          </span>
          <h3 className="text-2xl sm:text-3xl font-sans text-[#103B25] font-bold tracking-tight mt-1">
            {value}
          </h3>
        </div>

        <div className="w-11 h-11 rounded-2xl bg-[#F8F3E9] text-[#103B25] border border-[#E9E1D2] flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5 text-[#103B25]" />
        </div>
      </div>

      {change && (
        <div className="pt-3 border-t border-[#F8F3E9] flex items-center gap-1.5 text-xs font-sans">
          <span
            className={`inline-flex items-center gap-0.5 font-semibold text-[11px] px-2 py-0.5 rounded-full ${
              isPositive ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
            }`}
          >
            {isPositive ? (
              <ArrowUpRight className="w-3.5 h-3.5" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5" />
            )}
            <span>{change}</span>
          </span>
        </div>
      )}
    </div>
  );
}
