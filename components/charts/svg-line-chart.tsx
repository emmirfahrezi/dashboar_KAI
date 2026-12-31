"use client";

import React, { useState } from "react";
import { formatNumber } from "@/lib/utils";

interface SvgLineChartProps<T> {
  data: T[];
  xKey: keyof T;
  yKey: keyof T;
  height?: number;
  width?: number;
  ariaLabel?: string;
  unit?: string;
  zeroBaseline?: boolean;
  valueFormatter?: (val: number) => string;
}

export function SvgLineChart<T>({
  data,
  xKey,
  yKey,
  height = 270,
  width = 680,
  ariaLabel = "Grafik Tren Garis",
  unit = "juta",
  zeroBaseline = false,
  valueFormatter = (val) => formatNumber(val, 2),
}: SvgLineChartProps<T>) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (!data || data.length === 0) {
    return (
      <div className="flex h-56 items-center justify-center text-xs text-slate-400">
        Tidak ada data yang tersedia
      </div>
    );
  }

  const padding = { top: 24, right: 24, bottom: 38, left: 56 };
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  const numericValues = data.map((d) => Number(d[yKey]));
  const rawMin = Math.min(...numericValues);
  const rawMax = Math.max(...numericValues);

  const minValue = zeroBaseline ? 0 : Math.floor(rawMin * 0.85);
  const maxValue = Math.ceil(rawMax * 1.08);
  const range = maxValue - minValue || 1;
  const peakIndex = numericValues.indexOf(rawMax);

  const getX = (index: number) => {
    if (data.length === 1) return padding.left + innerWidth / 2;
    return padding.left + (index * innerWidth) / (data.length - 1);
  };

  const getY = (val: number) => {
    return padding.top + innerHeight - ((val - minValue) / range) * innerHeight;
  };

  const ticks = Array.from({ length: 6 }, (_, i) => {
    const val = minValue + (range * i) / 5;
    return {
      value: val,
      y: getY(val),
    };
  });

  const points = data
    .map((d, i) => `${getX(i).toFixed(1)},${getY(Number(d[yKey])).toFixed(1)}`)
    .join(" ");

  const areaPath = `M ${getX(0)},${getY(Number(data[0][yKey]))} ${data
    .slice(1)
    .map((d, i) => `L ${getX(i + 1)},${getY(Number(d[yKey]))}`)
    .join(" ")} L ${getX(data.length - 1)},${padding.top + innerHeight} L ${getX(
    0
  )},${padding.top + innerHeight} Z`;

  return (
    <div className="relative w-full overflow-hidden select-none">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={ariaLabel}
      >
        <defs>
          <linearGradient id="areaGradientKaiNavy" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2d2a70" stopOpacity="0.14" />
            <stop offset="75%" stopColor="#2d2a70" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#2d2a70" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Clean horizontal gridlines */}
        {ticks.map((tick, idx) => (
          <g key={idx}>
            <line
              x1={padding.left}
              y1={tick.y}
              x2={width - padding.right}
              y2={tick.y}
              stroke={idx === 0 ? "#d8dce8" : "#eceef4"}
              strokeDasharray={idx === 0 ? "none" : "3,3"}
              strokeWidth="1"
            />
            <text
              x={padding.left - 10}
              y={tick.y + 3.5}
              textAnchor="end"
              className="fill-[#9ca3af] font-mono text-[10px]"
            >
              {Math.round(tick.value)} Jt
            </text>
          </g>
        ))}

        {/* Subtle KAI Navy area tint */}
        <path d={areaPath} fill="url(#areaGradientKaiNavy)" />

        {/* Crisp KAI Navy trend line */}
        <polyline
          points={points}
          fill="none"
          stroke="#2d2a70"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points and X-axis labels */}
        {data.map((d, i) => {
          const cx = getX(i);
          const cy = getY(Number(d[yKey]));
          const isHovered = hoveredIndex === i;
          const isPeak = i === peakIndex;
          const xText = String(d[xKey]);
          const isCovidLow = xText === "2021";

          return (
            <g
              key={i}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {isHovered && (
                <line
                  x1={cx}
                  y1={padding.top}
                  x2={cx}
                  y2={padding.top + innerHeight}
                  stroke="#2d2a70"
                  strokeOpacity="0.3"
                  strokeDasharray="2,2"
                  strokeWidth="1.25"
                />
              )}

              {/* Larger invisible hit target for easy hovering */}
              <circle cx={cx} cy={cy} r={12} fill="transparent" />

              {/* Point marker — KAI Orange on peak, KAI Navy on regular */}
              <circle
                cx={cx}
                cy={cy}
                r={isHovered ? 5.5 : isPeak ? 4.8 : 3.2}
                fill={isPeak ? "#f16623" : "#2d2a70"}
                stroke="#ffffff"
                strokeWidth={isHovered || isPeak ? 2 : 1.5}
                className="transition-all duration-150"
              />

              <text
                x={cx}
                y={height - 12}
                textAnchor="middle"
                className={`text-[10px] transition-colors ${
                  isHovered || isPeak
                    ? "fill-[#2d2a70] font-bold"
                    : isCovidLow
                    ? "fill-[#dc2626] font-semibold"
                    : "fill-[#6b7280] font-medium"
                }`}
              >
                {xText}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Clean Floating Tooltip */}
      {hoveredIndex !== null && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full transform rounded-lg border border-[#d8dce8] bg-white px-3 py-2 shadow-md"
          style={{
            left: `${(getX(hoveredIndex) / width) * 100}%`,
            top: `${(getY(Number(data[hoveredIndex][yKey])) / height) * 100 - 4}%`,
          }}
        >
          <p className="text-[11px] font-semibold text-[#6b7280]">
            Periode {String(data[hoveredIndex][xKey])}
          </p>
          <p className="font-mono text-xs font-bold text-[#2d2a70] tabular-nums">
            {valueFormatter(Number(data[hoveredIndex][yKey]))} {unit} orang
          </p>
        </div>
      )}
    </div>
  );
}
