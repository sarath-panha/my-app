import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

type Props = {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: LucideIcon;
};

export default function StatCard({
  title,
  value,
  change,
  positive,
  icon: Icon,
}: Props) {
  return (
    <div className="bg-surface-container-lowest rounded-shape-lg border border-outline-variant p-5 flex flex-col gap-4 hover:shadow-elevation-1 transition-shadow duration-200 cursor-default">
      {/* Header */}
      <div className="flex items-start justify-between">
        <span className="text-sm font-medium text-on-surface-variant">
          {title}
        </span>
        <div className="w-10 h-10 rounded-shape-md bg-primary-container flex items-center justify-center flex-shrink-0">
          <Icon size={18} className="text-on-primary-container" />
        </div>
      </div>

      {/* Value */}
      <p className="text-[2rem] font-light tracking-tight text-on-surface leading-none">
        {value}
      </p>

      {/* Trend */}
      <div
        className={`flex items-center gap-1.5 ${positive ? "text-tertiary" : "text-error"}`}
      >
        {positive ? (
          <TrendingUp size={14} strokeWidth={2} />
        ) : (
          <TrendingDown size={14} strokeWidth={2} />
        )}
        <span className="text-xs font-medium">{change} vs last month</span>
      </div>
    </div>
  );
}
