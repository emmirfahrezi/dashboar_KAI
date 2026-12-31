"use client";

import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { SvgBarList } from "@/components/charts/svg-bar-list";
import { MODES_DATA_2024, MODES_SHARE_DATA } from "@/data/kai-passenger-data";

export function ModesCharts() {
  const modeVolumeItems = MODES_DATA_2024.map((m) => ({
    label: m.name,
    value: m.pass,
  }));

  const modeShareItems = MODES_SHARE_DATA.map((m) => ({
    label: m.name,
    value: m.share,
  }));

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-bold text-[#111827]">
              Volume Penumpang Berdasarkan Moda
            </CardTitle>
            <span className="text-[11px] font-semibold text-[#6b7280]">
              Juta Orang (2024)
            </span>
          </div>
          <CardDescription className="text-xs text-[#6b7280]">
            Distribusi volume perjalanan per kategori moda rel di Indonesia.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SvgBarList
            items={modeVolumeItems}
            suffix=" jt"
            decimals={2}
            highlightHighest={true}
            allowNegative={false}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-bold text-[#111827]">
              Kontribusi Pangsa Pasar Moda (%)
            </CardTitle>
            <span className="text-[11px] font-semibold text-[#6b7280]">
              Pangsa Rel
            </span>
          </div>
          <CardDescription className="text-xs text-[#6b7280]">
            Persentase kontribusi masing-masing moda terhadap total nasional 2024.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SvgBarList
            items={modeShareItems}
            suffix="%"
            decimals={1}
            highlightHighest={true}
            allowNegative={false}
          />
        </CardContent>
      </Card>
    </div>
  );
}
