import React from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KPICardProps {
  label: string;
  value: string;
  foot?: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "orange" | "neutral";
  accent?: "navy" | "orange" | "none";
  valueAccent?: boolean;
}

export function KPICard({
  label,
  value,
  foot,
  delta,
  deltaTone = "positive",
  accent = "none",
  valueAccent = false,
}: KPICardProps) {
  const toneColor = {
    positive: "text-[#15803d]",
    negative: "text-[#dc2626]",
    orange: "text-[#d9531e]",
    neutral: "text-[#6b7280]",
  }[deltaTone];

  return (
    <Card className="relative overflow-hidden rounded-xl border border-[#e2e6f0] bg-white p-5">
      {accent === "navy" && (
        <div
          className="absolute inset-x-0 top-0 h-[3px] bg-[#2d2a70]"
          aria-hidden="true"
        />
      )}
      {accent === "orange" && (
        <div
          className="absolute inset-x-0 top-0 h-[3px] bg-[#f16623]"
          aria-hidden="true"
        />
      )}

      <div className="flex h-full flex-col justify-between gap-3">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6b7280]">
            {label}
          </div>
          <div
            className={cn(
              "mt-2 font-mono text-2xl sm:text-[26px] font-bold tracking-tight tabular-nums",
              valueAccent ? "text-[#2d2a70]" : "text-[#111827]"
            )}
          >
            {value}
          </div>
        </div>

        <div className="text-[11px] leading-snug">
          {delta ? (
            <span className={cn("font-semibold", toneColor)}>{delta}</span>
          ) : foot ? (
            <span className="text-[#6b7280]">{foot}</span>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
