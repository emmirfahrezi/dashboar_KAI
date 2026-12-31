"use client";

import React, { useState } from "react";
import { MonthlyRecord } from "@/types/dashboard";
import { formatNumber, formatPercent } from "@/lib/utils";

interface SvgColumnChartProps {
  data: MonthlyRecord[];
  height?: number;
  width?: number;
}

export function SvgColumnChart({
  data,
  height = 300,
  width = 760,
}: SvgColumnChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (!data || data.length === 0) {
    return (
      <div className="flex h-56 items-center justify-center text-xs text-slate-400">
        Tidak ada data bulanan
      </div>
    );
  }

  const padding = { top: 40, right: 20, bottom: 42, left: 52 };
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  const maxVal = Math.max(...data.map((d) => d.pass));
  const yCeil = Math.ceil((maxVal * 1.15) / 10) * 10;

  const slotWidth = innerWidth / data.length;
  const barWidth = Math.min(36, slotWidth * 0.62);

  const getY = (val: number) => {
    return padding.top + innerHeight - (val / yCeil) * innerHeight;
  };

  const ticks = [0, yCeil * 0.25, yCeil * 0.5, yCeil * 0.75, yCeil];
  const peakItem = data.reduce((a, b) => (a.pass > b.pass ? a : b));

  return (
    <div className="relative w-full overflow-hidden select-none">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Grafik Batang Penumpang Bulanan"
      >
        {/* Horizontal grid lines */}
        {ticks.map((tickVal, idx) => {
          const y = getY(tickVal);
          return (
            <g key={idx}>
              <line
                x1={padding.left}
                y1={y}
                x2={width - padding.right}
                y2={y}
                stroke={idx === 0 ? "#d8dce8" : "#eceef4"}
                strokeDasharray={idx === 0 ? "none" : "3,3"}
                strokeWidth="1"
              />
              <text
                x={padding.left - 10}
                y={y + 3.5}
                textAnchor="end"
                className="fill-[#9ca3af] font-mono text-[10px]"
              >
                {Math.round(tickVal)} Jt
              </text>
            </g>
          );
        })}

        {/* Vertical Columns */}
        {data.map((item, idx) => {
          const xSlotCenter = padding.left + idx * slotWidth + slotWidth / 2;
          const barX = xSlotCenter - barWidth / 2;
          const barY = getY(item.pass);
          const barH = innerHeight - (barY - padding.top);
          const isPeak = item.pass === peakItem.pass;
          const isHovered = hoveredIdx === idx;

          return (
            <g
              key={idx}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {isHovered && (
                <rect
                  x={xSlotCenter - slotWidth / 2 + 2}
                  y={padding.top}
                  width={slotWidth - 4}
                  height={innerHeight}
                  fill="#2d2a70"
                  fillOpacity="0.05"
                  rx="6"
                />
              )}

              {/* Clean static Peak marker — KAI Orange (#F16623) */}
              {isPeak && (
                <g>
                  <rect
                    x={xSlotCenter - 24}
                    y={barY - 22}
                    width="48"
                    height="15"
                    rx="4"
                    fill="#f16623"
                  />
                  <text
                    x={xSlotCenter}
                    y={barY - 11.5}
                    textAnchor="middle"
                    fill="#ffffff"
                    className="text-[8.5px] font-bold tracking-wider"
                  >
                    PUNCAK
                  </text>
                </g>
              )}

              {/* Bar */}
              <rect
                x={barX}
                y={barY}
                width={barWidth}
                height={Math.max(4, barH)}
                rx="4"
                fill={
                  isPeak
                    ? "#f16623"
                    : isHovered
                    ? "#1f1d54"
                    : "#2d2a70"
                }
                className="transition-colors duration-150"
              />

              {/* Value label above bar */}
              <text
                x={xSlotCenter}
                y={isPeak ? barY - 27 : barY - 6}
                textAnchor="middle"
                className={`text-[10px] font-mono font-semibold transition-colors ${
                  isPeak
                    ? "fill-[#d9531e] font-bold"
                    : isHovered
                    ? "fill-[#2d2a70] font-bold"
                    : "fill-[#6b7280]"
                }`}
              >
                {formatNumber(item.pass, 1)}
              </text>

              {/* Month label */}
              <text
                x={xSlotCenter}
                y={height - 16}
                textAnchor="middle"
                className={`text-[11px] transition-colors ${
                  isPeak
                    ? "fill-[#d9531e] font-bold"
                    : isHovered
                    ? "fill-[#2d2a70] font-bold"
                    : "fill-[#4b5563] font-medium"
                }`}
              >
                {item.m}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Clean Hover Tooltip */}
      {hoveredIdx !== null && (
        <div
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full transform rounded-lg border border-[#d8dce8] bg-white p-3 shadow-md"
          style={{
            left: `${
              ((padding.left + hoveredIdx * slotWidth + slotWidth / 2) /
                width) *
              100
            }%`,
            top: `${
              (getY(data[hoveredIdx].pass) / height) * 100 -
              (data[hoveredIdx].isPeak ? 10 : 4)
            }%`,
          }}
        >
          <div className="text-xs font-bold text-[#111827]">
            {data[hoveredIdx].fullName}
            {data[hoveredIdx].isPeak ? " · Puncak" : ""}
          </div>

          <div className="mt-0.5 font-mono text-sm font-bold text-[#2d2a70] tabular-nums">
            {formatNumber(data[hoveredIdx].pass, 2)} juta penumpang
          </div>

          {data[hoveredIdx].diffFromPrev !== null &&
          data[hoveredIdx].diffFromPrev !== undefined ? (
            <div className="mt-1 text-[11px] text-[#6b7280]">
              vs bulan lalu:{" "}
              <span
                className={`font-mono font-semibold ${
                  data[hoveredIdx].diffFromPrev! >= 0
                    ? "text-[#15803d]"
                    : "text-[#dc2626]"
                }`}
              >
                {data[hoveredIdx].diffFromPrev! >= 0 ? "+" : ""}
                {formatNumber(data[hoveredIdx].diffFromPrev!, 2)} jt (
                {formatPercent(data[hoveredIdx].growthFromPrev || 0)})
              </span>
            </div>
          ) : (
            <div className="mt-1 text-[10px] text-[#9ca3af]">
              Bulan awal periode tahunan
            </div>
          )}
        </div>
      )}
    </div>
  );
}
