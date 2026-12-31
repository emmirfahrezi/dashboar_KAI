"use client";

import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { SvgLineChart } from "@/components/charts/svg-line-chart";
import { SvgBarList } from "@/components/charts/svg-bar-list";
import { ANNUAL_DATA, ANNUAL_YOY_DATA } from "@/data/kai-passenger-data";

export function AnnualCharts() {
  const yoyItems = ANNUAL_YOY_DATA.filter((d) => d.growth !== null).map((d) => ({
    label: String(d.year),
    value: d.growth as number,
    highlight: d.year === 2026,
  }));

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Left Card (7 cols): Perjalanan Penumpang */}
      <Card className="lg:col-span-7">
        <CardHeader className="mb-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <CardTitle className="text-sm font-bold text-[#111827]">
                Perjalanan Penumpang Tahunan (2015–2026)
              </CardTitle>
              <CardDescription className="text-xs text-[#6b7280] mt-0.5">
                Volume perjalanan penumpang (ritase tiket) dalam satuan juta orang per tahun.
              </CardDescription>
            </div>

            {/* Clean inline hairline legend — no green slop */}
            <div className="flex items-center gap-4 text-[11px] font-medium text-[#4b5563] shrink-0 pt-0.5">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-[2px] w-3.5 bg-[#2d2a70]" />
                <span>Volume (Jt)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-[#f16623]" />
                <span>Puncak</span>
              </span>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <SvgLineChart
            data={ANNUAL_DATA}
            xKey="year"
            yKey="pass"
            ariaLabel="Grafik tren penumpang kereta tahun 2015 hingga 2026"
          />
        </CardContent>
      </Card>

      {/* Right Card (5 cols): Pertumbuhan YoY */}
      <Card className="lg:col-span-5">
        <CardHeader className="mb-4">
          <CardTitle className="text-sm font-bold text-[#111827]">
            Pertumbuhan Year-on-Year (YoY)
          </CardTitle>
          <CardDescription className="text-xs text-[#6b7280] mt-0.5">
            Perubahan persentase volume penumpang dibanding tahun sebelumnya.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <SvgBarList
            items={yoyItems}
            suffix="%"
            decimals={1}
            allowNegative={true}
          />
        </CardContent>
      </Card>
    </div>
  );
}
