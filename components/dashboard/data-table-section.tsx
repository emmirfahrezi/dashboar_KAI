"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { DashboardScope } from "@/types/dashboard";
import {
  ANNUAL_YOY_DATA,
  getMonthlyDataForYear,
  MODES_DATA_2024,
  TOTAL_MODES_PASSENGERS,
} from "@/data/kai-passenger-data";
import { formatNumber, formatPercent } from "@/lib/utils";

interface DataTableSectionProps {
  scope: DashboardScope;
}

export function DataTableSection({ scope }: DataTableSectionProps) {
  const [selectedTableYear, setSelectedTableYear] = useState<number>(2026);

  const monthlyData = getMonthlyDataForYear(selectedTableYear);

  return (
    <section className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-[15px] font-bold tracking-tight text-[#111827]">
            Rincian Data Statistik
          </h2>
          <p className="mt-0.5 text-xs text-[#6b7280]">
            {scope === "annual" &&
              "Jumlah penumpang tahunan dan dinamika pertumbuhan year-on-year (2015–2026)."}
            {scope === "monthly" &&
              `Rincian volume bulanan, selisih kenaikan (juta), dan pertumbuhan MoM tahun ${selectedTableYear}.`}
            {scope === "modes" &&
              "Komposisi volume dan kontribusi pangsa moda transportasi kereta api di Indonesia."}
          </p>
        </div>

        {scope === "monthly" && (
          <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
            <span className="text-[#6b7280] text-[11px]">Tahun data:</span>
            <div className="inline-flex rounded-lg border border-[#e2e6f0] bg-[#f4f5f9] p-0.5">
              {[2026, 2025, 2024].map((year) => (
                <button
                  key={year}
                  type="button"
                  onClick={() => setSelectedTableYear(year)}
                  className={`rounded-md px-2.5 py-0.5 text-xs font-semibold transition-colors ${
                    selectedTableYear === year
                      ? "bg-[#2d2a70] text-white"
                      : "text-[#4b5563] hover:text-[#111827]"
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          {scope === "annual" && (
            <table className="w-full min-w-[550px] border-collapse text-left text-xs">
              <thead className="border-b border-[#eceef4] bg-[#f8f9fc] text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">
                <tr>
                  <th className="px-5 py-3">Tahun</th>
                  <th className="px-5 py-3 text-right">Penumpang (Juta)</th>
                  <th className="px-5 py-3 text-right">Perubahan (Juta)</th>
                  <th className="px-5 py-3 text-right">Pertumbuhan YoY</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eceef4] bg-white">
                {ANNUAL_YOY_DATA.map((row) => {
                  const isNegative = row.growth !== null && row.growth < 0;
                  const isCurrentYear = row.year === 2026;
                  return (
                    <tr
                      key={row.year}
                      className={`transition-colors hover:bg-[#f8f9fc] ${
                        isCurrentYear ? "bg-[#f8f9fc] font-semibold" : ""
                      }`}
                    >
                      <td className="px-5 py-3 text-[#111827]">
                        <span>{row.year}</span>
                        {isCurrentYear && (
                          <span className="ml-2 text-[10px] font-semibold text-[#f16623]">
                            Terkini
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-right font-mono font-medium text-[#111827] tabular-nums">
                        {formatNumber(row.pass, 2)}
                      </td>
                      <td className="px-5 py-3 text-right font-mono text-[#6b7280] tabular-nums">
                        {row.diff !== null
                          ? (row.diff > 0 ? "+" : "") + formatNumber(row.diff, 2)
                          : "—"}
                      </td>
                      <td className="px-5 py-3 text-right font-mono font-semibold tabular-nums">
                        {row.growth !== null ? (
                          <span
                            className={
                              isNegative ? "text-[#dc2626]" : "text-[#15803d]"
                            }
                          >
                            {formatPercent(row.growth)}
                          </span>
                        ) : (
                          <span className="text-[#9ca3af]">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {scope === "monthly" && (
            <table className="w-full min-w-[620px] border-collapse text-left text-xs">
              <thead className="border-b border-[#eceef4] bg-[#f8f9fc] text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">
                <tr>
                  <th className="px-5 py-3">Bulan</th>
                  <th className="px-5 py-3 text-right">Penumpang (Juta)</th>
                  <th className="px-5 py-3 text-right">Selisih (Juta)</th>
                  <th className="px-5 py-3 text-right">Pertumbuhan MoM</th>
                  <th className="px-5 py-3 text-right">Status Volume</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eceef4] bg-white">
                {monthlyData.map((row) => {
                  const isNegative =
                    row.growthFromPrev !== null &&
                    row.growthFromPrev !== undefined &&
                    row.growthFromPrev < 0;

                  return (
                    <tr
                      key={row.m}
                      className={`transition-colors hover:bg-[#f8f9fc] ${
                        row.isPeak ? "bg-[#fff8f4]" : ""
                      }`}
                    >
                      <td className="px-5 py-3 font-semibold text-[#111827]">
                        {row.fullName}{" "}
                        <span className="text-[10px] font-normal text-[#9ca3af]">
                          ({row.m})
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right font-mono font-medium text-[#111827] tabular-nums">
                        {formatNumber(row.pass, 2)}
                      </td>
                      <td className="px-5 py-3 text-right font-mono tabular-nums">
                        {row.diffFromPrev !== null &&
                        row.diffFromPrev !== undefined ? (
                          <span
                            className={
                              row.diffFromPrev > 0
                                ? "text-[#15803d] font-semibold"
                                : row.diffFromPrev < 0
                                ? "text-[#dc2626] font-semibold"
                                : "text-[#6b7280]"
                            }
                          >
                            {row.diffFromPrev > 0 ? "+" : ""}
                            {formatNumber(row.diffFromPrev, 2)} jt
                          </span>
                        ) : (
                          <span className="text-[#9ca3af]">—</span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-right font-mono font-semibold tabular-nums">
                        {row.growthFromPrev !== null &&
                        row.growthFromPrev !== undefined ? (
                          <span
                            className={
                              isNegative ? "text-[#dc2626]" : "text-[#15803d]"
                            }
                          >
                            {formatPercent(row.growthFromPrev)}
                          </span>
                        ) : (
                          <span className="text-[#9ca3af]">—</span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-right">
                        {row.isPeak ? (
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#d9531e]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#f16623]" />
                            {selectedTableYear === 2026
                              ? "Puncak Berjalan"
                              : "Puncak Tahunan"}
                          </span>
                        ) : row.m === "Feb" ? (
                          <span className="text-[11px] text-[#6b7280]">
                            Titik Terendah
                          </span>
                        ) : (
                          <span className="text-[11px] text-[#9ca3af]">
                            Normal
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              {selectedTableYear === 2026 && (
                <tfoot>
                  <tr>
                    <td
                      colSpan={5}
                      className="border-t border-[#eceef4] bg-[#f8f9fc] px-5 py-2.5 text-[11px] text-[#6b7280]"
                    >
                      Catatan: Tahun 2026 merupakan tahun berjalan resmi s.d.
                      Oktober 2026. Data bulan November &amp; Desember belum
                      rilis.
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          )}

          {scope === "modes" && (
            <table className="w-full min-w-[550px] border-collapse text-left text-xs">
              <thead className="border-b border-[#eceef4] bg-[#f8f9fc] text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">
                <tr>
                  <th className="px-5 py-3">Moda / Kategori Transportasi</th>
                  <th className="px-5 py-3 text-right">Penumpang (Juta)</th>
                  <th className="px-5 py-3 text-right">Persentase Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eceef4] bg-white">
                {MODES_DATA_2024.map((row) => (
                  <tr key={row.name} className="hover:bg-[#f8f9fc]">
                    <td className="px-5 py-3 font-semibold text-[#111827]">
                      {row.name}
                    </td>
                    <td className="px-5 py-3 text-right font-mono font-medium text-[#111827] tabular-nums">
                      {formatNumber(row.pass, 3)}
                    </td>
                    <td className="px-5 py-3 text-right font-mono font-semibold text-[#2d2a70] tabular-nums">
                      {formatNumber(
                        (row.pass / TOTAL_MODES_PASSENGERS) * 100,
                        2
                      )}
                      %
                    </td>
                  </tr>
                ))}
                <tr className="border-t-2 border-[#d8dce8] bg-[#f8f9fc] font-bold">
                  <td className="px-5 py-3.5 text-[#111827]">
                    Total Kategori pada Tabel BPS
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-[#111827] tabular-nums">
                    {formatNumber(TOTAL_MODES_PASSENGERS, 3)}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-[#2d2a70] tabular-nums">
                    100,00%
                  </td>
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </Card>
    </section>
  );
}
