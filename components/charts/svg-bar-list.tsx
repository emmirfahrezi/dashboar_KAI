"use client";

import React from "react";
import { formatNumber, cn } from "@/lib/utils";

interface BarListItem {
  label: string;
  value: number;
  secondaryLabel?: string;
  color?: string;
  highlight?: boolean;
}

interface SvgBarListProps {
  items: BarListItem[];
  suffix?: string;
  decimals?: number;
  maxCustom?: number;
  highlightHighest?: boolean;
  allowNegative?: boolean;
}

export function SvgBarList({
  items,
  suffix = "",
  decimals = 1,
  maxCustom,
  highlightHighest = false,
  allowNegative = true,
}: SvgBarListProps) {
  if (!items || items.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center text-xs text-slate-400">
        Tidak ada data
      </div>
    );
  }

  const values = items.map((i) => i.value);
  const maxAbs = Math.max(...values.map((v) => Math.abs(v))) || 1;
  const maxVal = Math.max(...values);
  const maxValue = maxCustom || maxAbs * 1.05;

  return (
    <div className="space-y-2.5 py-1">
      {items.map((item, idx) => {
        const isNegative = item.value < 0;
        const isHighlighted =
          item.highlight || (highlightHighest && item.value === maxVal && !isNegative);
        const widthPercent = Math.min(
          100,
          Math.max(4, (Math.abs(item.value) / maxValue) * 100)
        );

        return (
          <div
            key={idx}
            className="group grid grid-cols-[minmax(88px,1fr)_2.6fr_68px] items-center gap-3 text-xs"
          >
            {/* Row Label */}
            <div
              className={cn(
                "truncate transition-colors",
                isHighlighted
                  ? "font-bold text-[#2d2a70]"
                  : "font-medium text-[#4b5563] group-hover:text-[#111827]"
              )}
            >
              {item.label}
            </div>

            {/* Bar Track & Fill */}
            <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#f1f3f8]">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-300 ease-out",
                  isNegative
                    ? "bg-[#dc2626]"
                    : isHighlighted
                    ? "bg-[#f16623]"
                    : "bg-[#2d2a70] group-hover:bg-[#3f3b96]"
                )}
                style={{ width: `${widthPercent}%` }}
              />
            </div>

            {/* Tabular Value */}
            <div
              className={cn(
                "text-right font-mono text-xs font-semibold tabular-nums",
                isNegative
                  ? "text-[#dc2626] font-bold"
                  : isHighlighted
                  ? "text-[#2d2a70] font-bold"
                  : "text-[#111827]"
              )}
            >
              {isNegative ? "" : item.value > 0 && allowNegative ? "+" : ""}
              {formatNumber(item.value, decimals)}
              {suffix}
            </div>
          </div>
        );
      })}
    </div>
  );
}
