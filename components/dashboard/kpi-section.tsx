"use client";

import React from "react";
import { KPICard } from "./kpi-card";
import { DashboardScope, CompareYear } from "@/types/dashboard";
import {
  ANNUAL_DATA,
  MONTHLY_DATA_2026,
  MODES_DATA_2024,
  TOTAL_MODES_PASSENGERS,
} from "@/data/kai-passenger-data";
import { formatNumber, formatPercent } from "@/lib/utils";

interface KPISectionProps {
  scope: DashboardScope;
  compareYear: CompareYear;
  timeHorizon?: "5" | "10" | "12";
}

export function KPISection({
  scope,
  compareYear,
  timeHorizon = "12",
}: KPISectionProps) {
  if (scope === "annual") {
    const selected =
      ANNUAL_DATA.find((d) => d.year === compareYear) ||
      ANNUAL_DATA[ANNUAL_DATA.length - 1];
    const selectedIdx = ANNUAL_DATA.findIndex((d) => d.year === selected.year);
    const prev = selectedIdx > 0 ? ANNUAL_DATA[selectedIdx - 1] : null;
    const growth = prev ? ((selected.pass - prev.pass) / prev.pass) * 100 : 0;

    const horizonYears =
      timeHorizon === "5"
        ? ANNUAL_DATA.slice(-5)
        : timeHorizon === "10"
        ? ANNUAL_DATA.slice(-10)
        : ANNUAL_DATA;

    const baseYearData = horizonYears[0];
    const last = ANNUAL_DATA[ANNUAL_DATA.length - 1];
    const totalGrowth =
      ((last.pass - baseYearData.pass) / baseYearData.pass) * 100;

    const peak2026 = MONTHLY_DATA_2026.reduce((a, b) =>
      a.pass > b.pass ? a : b
    );
    const realized2026 = MONTHLY_DATA_2026.reduce((a, b) => a + b.pass, 0);
    const lowest = horizonYears.reduce((a, b) => (a.pass < b.pass ? a : b));

    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          label={
            selected.year === 2026
              ? "Proyeksi Penumpang 2026"
              : `Volume Penumpang ${selected.year}`
          }
          value={`${formatNumber(selected.pass, 2)} Jt`}
          delta={
            selected.year === 2026
              ? `${formatPercent(growth)} vs 2025 · Okt: ${formatNumber(realized2026, 2)} Jt`
              : prev
              ? `${formatPercent(growth)} dibanding ${prev.year}`
              : "Tahun dasar seri historis"
          }
          deltaTone={growth >= 0 ? "positive" : "negative"}
          accent="navy"
        />

        <KPICard
          label={`Pertumbuhan ${baseYearData.year}–2026`}
          value={`${totalGrowth >= 0 ? "+" : ""}${formatNumber(totalGrowth, 1)}%`}
          foot={`Naik dari ${formatNumber(baseYearData.pass, 2)} Jt (${baseYearData.year})`}
          valueAccent
        />

        <KPICard
          label="Puncak Berjalan (s.d. Okt)"
          value={`${peak2026.fullName} · ${formatNumber(peak2026.pass, 2)} Jt`}
          delta="Libur sekolah · Nov–Des belum rilis"
          deltaTone="orange"
          accent="orange"
        />

        <KPICard
          label="Terendah dalam Sejarah"
          value={`${formatNumber(lowest.pass, 2)} Jt`}
          delta={`Kontraksi pandemi Covid-19 (${lowest.year})`}
          deltaTone="negative"
        />
      </div>
    );
  }

  if (scope === "monthly") {
    const sum = MONTHLY_DATA_2026.reduce((a, b) => a + b.pass, 0);
    const avg = sum / MONTHLY_DATA_2026.length;
    const peak = MONTHLY_DATA_2026.reduce((a, b) => (a.pass > b.pass ? a : b));
    const low = MONTHLY_DATA_2026.reduce((a, b) => (a.pass < b.pass ? a : b));

    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          label="Realisasi 2026 (s.d. Okt)"
          value={`${formatNumber(sum, 2)} Jt`}
          foot="Akumulasi 10 bulan tahun berjalan"
          accent="navy"
        />
        <KPICard
          label="Rata-rata per Bulan"
          value={`${formatNumber(avg, 2)} Jt`}
          foot="Rata-rata mobilitas Jan–Okt 2026"
          valueAccent
        />
        <KPICard
          label="Puncak Tahun Berjalan"
          value={`${peak.fullName} · ${formatNumber(peak.pass, 2)} Jt`}
          delta="Tertinggi Jan–Okt (Libur Sekolah)"
          deltaTone="orange"
          accent="orange"
        />
        <KPICard
          label="Bulan Terendah"
          value={`${low.fullName} · ${formatNumber(low.pass, 2)} Jt`}
          foot="Jumlah hari kalender tersedikit (28 hari)"
        />
      </div>
    );
  }

  const largestMode = MODES_DATA_2024[0];
  const smallestMode = MODES_DATA_2024[MODES_DATA_2024.length - 1];
  const jabodetabekShare = (largestMode.pass / TOTAL_MODES_PASSENGERS) * 100;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <KPICard
        label="Total Moda Rel (2024)"
        value={`${formatNumber(TOTAL_MODES_PASSENGERS, 2)} Jt`}
        foot="Cakupan luas 7 kategori rel nasional"
        accent="navy"
      />
      <KPICard
        label="Moda Terbesar"
        value={largestMode.name}
        delta={`${formatNumber(largestMode.pass, 2)} Jt perjalanan`}
        deltaTone="positive"
      />
      <KPICard
        label="Pangsa KRL Jabodetabek"
        value={`${formatNumber(jabodetabekShare, 1)}%`}
        delta="Melewati ambang 60% (RULE-03)"
        deltaTone="orange"
        accent="orange"
        valueAccent
      />
      <KPICard
        label="Moda Baru (Kereta Cepat)"
        value={`${formatNumber(smallestMode.pass, 2)} Jt`}
        foot={smallestMode.name}
      />
    </div>
  );
}
