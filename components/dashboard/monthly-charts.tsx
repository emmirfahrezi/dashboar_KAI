"use client";

import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { SvgColumnChart } from "@/components/charts/svg-column-chart";
import { SvgLineChart } from "@/components/charts/svg-line-chart";
import { SvgBarList } from "@/components/charts/svg-bar-list";
import { getMonthlyDataForYear, getQuarterData } from "@/data/kai-passenger-data";
import { formatNumber } from "@/lib/utils";
import { BarChart3, LineChart } from "lucide-react";

export function MonthlyCharts() {
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [chartType, setChartType] = useState<"column" | "line">("column");

  const monthlyData = getMonthlyDataForYear(selectedYear);
  const quarterData = getQuarterData(monthlyData);

  const peakMonth = monthlyData.reduce((a, b) => (a.pass > b.pass ? a : b));
  const highestSurge = monthlyData
    .filter((d) => d.diffFromPrev !== null && d.diffFromPrev !== undefined)
    .reduce(
      (a, b) => ((a.diffFromPrev || 0) > (b.diffFromPrev || 0) ? a : b),
      monthlyData[1]
    );

  const momItems = monthlyData
    .filter((d) => d.diffFromPrev !== null && d.diffFromPrev !== undefined)
    .map((d) => ({
      label: d.fullName,
      value: d.diffFromPrev || 0,
    }));

  const quarterItems = quarterData.map((q) => ({
    label: q.label,
    value: q.pass,
  }));

  return (
    <div className="space-y-5">
      {/* Year & Chart Style Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e2e6f0] bg-white px-4 py-3">
        <div className="flex items-center gap-2.5 text-xs font-semibold text-[#374151]">
          <span>Tahun Analisis Bulanan:</span>
          <div className="inline-flex rounded-lg border border-[#e2e6f0] bg-[#f4f5f9] p-0.5">
            {[2026, 2025, 2024].map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setSelectedYear(year)}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                  selectedYear === year
                    ? "bg-[#2d2a70] text-white"
                    : "text-[#4b5563] hover:text-[#111827]"
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#6b7280]">Tampilan:</span>
          <div className="inline-flex rounded-lg border border-[#e2e6f0] bg-[#f4f5f9] p-0.5">
            <button
              type="button"
              onClick={() => setChartType("column")}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                chartType === "column"
                  ? "bg-[#2d2a70] text-white"
                  : "text-[#4b5563] hover:text-[#111827]"
              }`}
            >
              <BarChart3 className="h-3 w-3" />
              <span>Batang</span>
            </button>
            <button
              type="button"
              onClick={() => setChartType("line")}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                chartType === "line"
                  ? "bg-[#2d2a70] text-white"
                  : "text-[#4b5563] hover:text-[#111827]"
              }`}
            >
              <LineChart className="h-3 w-3" />
              <span>Garis</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Monthly Volume Chart */}
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <CardTitle className="text-sm font-bold text-[#111827]">
                Volume Penumpang per Bulan ({selectedYear})
              </CardTitle>
              <CardDescription className="text-xs text-[#6b7280] mt-0.5">
                {selectedYear === 2026
                  ? "Puncak tertinggi tahun berjalan (Jan–Okt) tercatat di bulan "
                  : `Puncak tertinggi tahun ${selectedYear} tercatat di bulan `}
                <strong className="text-[#d9531e] font-semibold">
                  {peakMonth.fullName} ({formatNumber(peakMonth.pass, 2)} juta)
                </strong>
                {selectedYear === 2026
                  ? " pada masa libur sekolah (November & Desember belum rilis)."
                  : "."}
              </CardDescription>
            </div>

            <div className="flex items-center gap-4 text-[11px] font-medium text-[#4b5563] shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#f16623]" />
                <span>Puncak ({peakMonth.m})</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#2d2a70]" />
                <span>Reguler</span>
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {chartType === "column" ? (
            <SvgColumnChart data={monthlyData} height={310} />
          ) : (
            <SvgLineChart
              data={monthlyData}
              xKey="m"
              yKey="pass"
              ariaLabel={`Grafik garis bulanan tahun ${selectedYear}`}
            />
          )}
        </CardContent>
      </Card>

      {/* MoM & Quarterly Row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-bold text-[#111827]">
                Perubahan Penumpang Bulanan (MoM)
              </CardTitle>
              <span className="text-[11px] font-semibold text-[#6b7280]">
                Juta Orang
              </span>
            </div>
            <CardDescription className="text-xs text-[#6b7280]">
              Lonjakan terbesar terjadi di bulan{" "}
              <strong className="text-[#2d2a70] font-semibold">
                {highestSurge.fullName} (+
                {formatNumber(highestSurge.diffFromPrev || 0, 2)} juta)
              </strong>
              .
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SvgBarList
              items={momItems}
              suffix=" jt"
              decimals={2}
              allowNegative={true}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-bold text-[#111827]">
                Akumulasi per Kuartal ({selectedYear})
              </CardTitle>
              <span className="text-[11px] font-semibold text-[#6b7280]">
                Q1–Q4 (Juta)
              </span>
            </div>
            <CardDescription className="text-xs text-[#6b7280]">
              Total volume perjalanan penumpang per kuartal.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SvgBarList
              items={quarterItems}
              suffix=" jt"
              decimals={2}
              highlightHighest={true}
              allowNegative={false}
            />
            <div className="mt-4 rounded-lg border border-[#e2e6f0] border-l-4 border-l-[#2d2a70] bg-[#f8f9fc] p-3 text-xs text-[#4b5563]">
              <div className="font-bold text-[#111827]">Pola Musiman</div>
              <p className="mt-1 leading-relaxed">
                {selectedYear === 2026
                  ? "Kuartal 3 (libur sekolah pertengahan tahun) menjadi periode terpadat tahun berjalan 2026. Kuartal 4 baru mencakup data resmi bulan Oktober (November & Desember belum rilis)."
                  : "Kuartal 3 (libur sekolah) dan Kuartal 4 (Natal & Tahun Baru) konsisten menjadi periode terpadat di seluruh jaringan KAI."}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
