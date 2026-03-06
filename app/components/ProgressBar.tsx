"use client";

type ProgressBarProps = {
  value: number;
  max?: number;
  label?: string;
  showLabel?: boolean;
  className?: string;
  barClassName?: string;
};

export default function ProgressBar({
  value,
  max = 100,
  label,
  showLabel = true,
  className = "",
  barClassName = "",
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={className}>
      {(label || showLabel) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && <span className="text-sm font-medium text-[#2d2a26] dark:text-[#FFE5D9]">{label}</span>}
          {showLabel && (
            <span className="text-xs text-[#5c564f] dark:text-[#d4a88a] tabular-nums">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div
        className="h-2 w-full rounded-full bg-[#e8c0c8]/50 dark:bg-[#4a2a2a] overflow-hidden"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label || `Progress: ${Math.round(percentage)}%`}
      >
        <div
          className={`h-full rounded-full bg-gradient-to-r from-[#e8a0ac] to-[#8b7355] transition-all duration-500 ease-out ${barClassName}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
