"use client";

import React from "react";
import { DashboardScope } from "@/types/dashboard";
import {
  ANNUAL_DATA,
  MONTHLY_DATA_2026,
  MODES_DATA_2024,
  TOTAL_MODES_PASSENGERS,
} from "@/data/kai-passenger-data";
import { formatNumber } from "@/lib/utils";

interface InsightsSectionProps {
  scope: DashboardScope;
}

export function InsightsSection({ scope }: InsightsSectionProps) {
  let insights: {
    tag: string;
    title: string;
    desc: string;
    accent: "navy" | "orange" | "red";
  }[] = [];

  if (scope === "annual") {
    const p2019 = ANNUAL_DATA.find((d) => d.year === 2019)!.pass;
    const p2020 = ANNUAL_DATA.find((d) => d.year === 2020)!.pass;
    const p2026 = ANNUAL_DATA.find((d) => d.year === 2026)!.pass;

    const covidDrop = (p2020 / p2019 - 1) * 100;
    const totalGrowth = (p2026 / p2019 - 1) * 100;

    insights = [
      {
        tag: "REKOR PERTUMBUHAN",
        title: "Volume 2026 Menembus 500 Juta",
        desc: `Proyeksi volume penumpang kereta api 2026 mencapai ${formatNumber(p2026, 2)} juta perjalanan, melampaui tingkat pra-pandemi 2019 sebesar ${formatNumber(totalGrowth, 1)}%.`,
        accent: "navy",
      },
      {
        tag: "KONTRAKSI HISTORIS",
        title: "Penurunan Tajam Periode Pandemi (2020–2021)",
        desc: `Volume anjlok ${formatNumber(Math.abs(covidDrop), 1)}% pada 2020 akibat pembatasan sosial ketat dan mencapai titik terendah pada 2021 sebelum bangkit konsisten sejak 2022.`,
        accent: "red",
      },
      {
        tag: "EKSPANSI KAPASITAS",
        title: "Elektrifikasi & Integrasi Antarmoda",
        desc: "Kenaikan pesat 2024–2026 ditopang elektrifikasi jalur baru, penambahan armada KRL, serta konektivitas stasiun transit dengan MRT, LRT, dan Kereta Cepat.",
        accent: "orange",
      },
    ];
  } else if (scope === "monthly") {
    const peak = MONTHLY_DATA_2026.reduce((a, b) => (a.pass > b.pass ? a : b));
    const low = MONTHLY_DATA_2026.reduce((a, b) => (a.pass < b.pass ? a : b));

    insights = [
      {
        tag: "PUNCAK BERJALAN",
        title: `Puncak Tahun Berjalan di ${peak.fullName}`,
        desc: `Pada tahun berjalan 2026 (Jan–Okt), volume tertinggi tercatat pada bulan ${peak.fullName} (${formatNumber(peak.pass, 2)} juta) didorong libur sekolah. November & Desember belum rilis.`,
        accent: "orange",
      },
      {
        tag: "LONJAKAN MUSIMAN",
        title: "Arus Mudik Lebaran di Bulan April",
        desc: `Bulan April (${formatNumber(MONTHLY_DATA_2026[3].pass, 2)} juta) mencatat lonjakan tajam seiring arus mudik dan balik Lebaran di lintas Jawa & Sumatera.`,
        accent: "navy",
      },
      {
        tag: "FAKTOR KALENDER",
        title: `Titik Terendah di ${low.fullName}`,
        desc: `Bulan ${low.fullName} mencatat volume terendah (${formatNumber(low.pass, 2)} juta) karena jumlah hari kalender paling sedikit (28 hari), bukan penurunan permintaan harian.`,
        accent: "navy",
      },
    ];
  } else {
    const jabodetabek = MODES_DATA_2024[0];
    const whoosh = MODES_DATA_2024.find((m) => m.name.includes("Whoosh"));

    insights = [
      {
        tag: "BEBAN UTAMA",
        title: "KRL Jabodetabek Sebagai Tulang Punggung",
        desc: `KRL Jabodetabek menyumbang ${formatNumber((jabodetabek.pass / TOTAL_MODES_PASSENGERS) * 100, 1)}% dari total moda rel nasional dengan ${formatNumber(jabodetabek.pass, 2)} juta perjalanan.`,
        accent: "orange",
      },
      {
        tag: "MODA PERKOTAAN BARU",
        title: "Ekspansi MRT, LRT & Kereta Cepat",
        desc: `MRT, LRT, dan KCIC Whoosh (${formatNumber(whoosh?.pass || 6.056, 2)} juta) mempercepat peralihan mobilitas perkotaan dan antarkota ke transportasi rel.`,
        accent: "navy",
      },
      {
        tag: "INTERMODALITAS",
        title: "Konektivitas Stasiun Sentral",
        desc: "Integrasi fisik dan tarif di stasiun sentral (Manggarai, Halim, Sudirman) mempermudah perpindahan penumpang antarmoda rel.",
        accent: "navy",
      },
    ];
  }

  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-[15px] font-bold tracking-tight text-[#111827]">
          Ringkasan Temuan Utama (Key Insights)
        </h2>
        <p className="text-xs text-[#6b7280]">
          Interpretasi otomatis berdasarkan dataset aktif yang ditampilkan.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {insights.map((item, idx) => (
          <div
            key={idx}
            className={`rounded-xl border border-[#e2e6f0] border-l-[3px] bg-white p-4.5 ${
              item.accent === "orange"
                ? "border-l-[#f16623]"
                : item.accent === "red"
                ? "border-l-[#dc2626]"
                : "border-l-[#2d2a70]"
            }`}
          >
            <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6b7280]">
              {item.tag}
            </div>
            <h3 className="mt-1 text-sm font-bold text-[#111827]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4b5563]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
