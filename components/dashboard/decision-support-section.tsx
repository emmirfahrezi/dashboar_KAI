"use client";

import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { X } from "lucide-react";
import { formatNumber } from "@/lib/utils";

export type DecisionScenario = "increase" | "shortfall";
export type DecisionLevel = "operasional" | "taktis" | "strategis";
export type DecisionStatus = "recommended" | "approved" | "completed" | "deferred";

export interface DecisionRecommendation {
  id: string;
  title: string;
  scenario: DecisionScenario;
  level: DecisionLevel;
  linkedRuleId: string;
  triggerCondition: string;
  description: string;
  expectedImpact: string;
  owner: string;
  timeframe: string;
  status: DecisionStatus;
  lastUpdated: string;
}

export interface DecisionLogEntry {
  id: string;
  timestamp: string;
  decisionId: string;
  decisionTitle: string;
  status: DecisionStatus;
  note: string;
  actor: string;
  owner: string;
}

const INITIAL_DECISIONS: DecisionRecommendation[] = [
  {
    id: "DEC-01",
    title: "KA Tambahan (Fakultatif) & Rekayasa Headway KRL",
    scenario: "increase",
    level: "operasional",
    linkedRuleId: "RULE-01",
    triggerCondition: "Lonjakan Bulanan > 47,00 Jt (Juli 48,90 Jt & Okt 47,10 Jt)",
    description:
      "Operasikan KA jarak jauh fakultatif di rute padat, pendekkan headway KRL jam sibuk menjadi 3–5 menit, dan tambah petugas peron pada stasiun transit (Manggarai, Sudirman, Gambir, Pasar Senen).",
    expectedImpact:
      "Menurunkan kepadatan peron hingga 25% dan menjaga okupansi gerbong dalam batas aman.",
    owner: "Direktorat Operasi & Pusdalopka KAI",
    timeframe: "Harian – Mingguan",
    status: "approved",
    lastUpdated: "2026-10-31 09:20 WIB",
  },
  {
    id: "DEC-02",
    title: "Percepatan Perawatan Sarana & Sinkronisasi Feeder",
    scenario: "increase",
    level: "taktis",
    linkedRuleId: "RULE-04",
    triggerCondition: "Pertumbuhan Tahunan YoY > +10% (Proyeksi +10,43% di 2026)",
    description:
      "Majukan jadwal preventive maintenance lokomotif dan gerbong di Balai Yasa sebelum puncak liburan, optimalkan alokasi subkelas tiket, serta selaraskan feeder MRT, LRT, dan TransJakarta.",
    expectedImpact:
      "Kesiapan armada 99%+ saat peak season (zero breakdown) dan arus keluar stasiun lebih lancar.",
    owner: "Direktorat Sarana & Divisi Niaga",
    timeframe: "Bulanan – Kuartalan",
    status: "recommended",
    lastUpdated: "2026-10-30 17:00 WIB",
  },
  {
    id: "DEC-03",
    title: "Investasi Pengadaan Rangkaian KRL Baru & Jalur Rel",
    scenario: "increase",
    level: "strategis",
    linkedRuleId: "RULE-03",
    triggerCondition: "Tren 12 Tahun +60,1% & Pangsa KRL Jabodetabek 65,03%",
    description:
      "Alokasikan belanja modal (Capex) untuk peremajaan rangkaian KRL berkapasitas besar, elektrifikasi jalur baru, pembaruan persinyalan, serta perluasan peron stasiun sentral.",
    expectedImpact:
      "Menambah daya tampung jangka panjang hingga >550 juta perjalanan/tahun secara berkelanjutan.",
    owner: "Direksi KAI & KAI Commuter (KCI)",
    timeframe: "Jangka Panjang (1 – 5 Tahun)",
    status: "approved",
    lastUpdated: "2026-10-28 13:15 WIB",
  },
  {
    id: "DEC-04",
    title: "Audit Okupansi Lintas Cabang, Evaluasi OTP & Promo Off-Peak",
    scenario: "shortfall",
    level: "operasional",
    linkedRuleId: "RULE-02",
    triggerCondition: "Target < 90% atau Penurunan MoM < -5%",
    description:
      "Lakukan audit ketepatan waktu (OTP) pada lintas dengan okupansi menurun, luncurkan promo tarif di jam/hari sepi (off-peak), dan kampanye bundling wisata antarkota.",
    expectedImpact:
      "Mendorong pemulihan tingkat keterisian kursi +8% hingga +12% pada bulan berikutnya.",
    owner: "Divisi Niaga & Pemasaran Penumpang",
    timeframe: "Segera (2 – 4 Minggu)",
    status: "recommended",
    lastUpdated: "2026-10-15 15:00 WIB",
  },
  {
    id: "DEC-05",
    title: "Efisiensi Formasi Rangkaian (Right-Sizing) Lintas Sepi",
    scenario: "shortfall",
    level: "taktis",
    linkedRuleId: "RULE-05",
    triggerCondition: "Realisasi Kumulatif < 85% Target atau Kontraksi YoY < 0%",
    description:
      "Sesuaikan jumlah gerbong per rangkaian (right-sizing) pada rute berokupansi rendah agar biaya operasional energi dan awak sarana tetap efisien tanpa mengurangi konektivitas.",
    expectedImpact:
      "Menekan pemborosan biaya operasional hingga 10–15% selama periode permintaan rendah.",
    owner: "Direktorat Operasi & Direktorat Keuangan",
    timeframe: "Jangka Menengah (1 – 3 Bulan)",
    status: "recommended",
    lastUpdated: "2026-10-16 10:10 WIB",
  },
];

const INITIAL_DECISION_LOGS: DecisionLogEntry[] = [
  {
    id: "DLOG-02",
    timestamp: "2026-10-31 09:20 WIB",
    decisionId: "DEC-01",
    decisionTitle: "KA Tambahan (Fakultatif) & Rekayasa Headway KRL",
    status: "approved",
    note: "Disetujui untuk rute padat Jawa & koridor KRL Jabodetabek menyusul realisasi Oktober 47,10 Jt.",
    actor: "Emmir Fahrezi (Analis Utama)",
    owner: "Direktorat Operasi & Pusdalopka KAI",
  },
  {
    id: "DLOG-01",
    timestamp: "2026-10-28 13:15 WIB",
    decisionId: "DEC-03",
    decisionTitle: "Investasi Pengadaan Rangkaian KRL Baru & Jalur Rel",
    status: "approved",
    note: "Masuk prioritas RKAP 2027 karena pangsa beban KRL Jabodetabek menembus 65,03% dari total nasional.",
    actor: "Manajemen Strategis KAI",
    owner: "Direksi KAI & KAI Commuter (KCI)",
  },
];

export function DecisionSupportSection() {
  const [decisions, setDecisions] =
    useState<DecisionRecommendation[]>(INITIAL_DECISIONS);
  const [decisionLogs, setDecisionLogs] =
    useState<DecisionLogEntry[]>(INITIAL_DECISION_LOGS);

  const [scenarioFilter, setScenarioFilter] = useState<
    "all" | DecisionScenario
  >("all");
  const [levelFilter, setLevelFilter] = useState<"all" | DecisionLevel>("all");

  // Interactive Target vs Realization Simulator
  const [simulatedRealization, setSimulatedRealization] = useState<number>(48.9);
  const [monthlyTarget, setMonthlyTarget] = useState<number>(45.0);

  // Modal state
  const [activeDecision, setActiveDecision] =
    useState<DecisionRecommendation | null>(null);
  const [targetStatus, setTargetStatus] = useState<DecisionStatus>("approved");
  const [decisionNote, setDecisionNote] = useState("");
  const [actorName, setActorName] = useState("Emmir Fahrezi (Analis Utama)");
  const [formError, setFormError] = useState("");

  const achievementPct = (simulatedRealization / monthlyTarget) * 100;
  const variance = simulatedRealization - monthlyTarget;

  const simulatorState:
    | "surge"
    | "on_track"
    | "warning_shortfall"
    | "critical_shortfall" =
    simulatedRealization >= 47.0 || achievementPct >= 105
      ? "surge"
      : achievementPct >= 95
      ? "on_track"
      : achievementPct >= 85
      ? "warning_shortfall"
      : "critical_shortfall";

  const formatNow = () => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const hh = String(now.getHours()).padStart(2, "0");
    const min = String(now.getMinutes()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd} ${hh}:${min} WIB`;
  };

  const openDecisionModal = (
    item: DecisionRecommendation,
    nextStatus: DecisionStatus
  ) => {
    setActiveDecision(item);
    setTargetStatus(nextStatus);
    setDecisionNote("");
    setFormError("");
  };

  const handleSaveDecision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDecision) return;

    if (!actorName.trim()) {
      setFormError("Nama pengambil keputusan / PIC wajib diisi.");
      return;
    }

    if (decisionNote.trim().length < 8) {
      setFormError(
        "Catatan dasar keputusan wajib diisi minimal 8 karakter untuk jejak audit."
      );
      return;
    }

    const timestamp = formatNow();
    setDecisions((prev) =>
      prev.map((d) =>
        d.id === activeDecision.id
          ? { ...d, status: targetStatus, lastUpdated: timestamp }
          : d
      )
    );

    const newLog: DecisionLogEntry = {
      id: `DLOG-0${decisionLogs.length + 1}`,
      timestamp,
      decisionId: activeDecision.id,
      decisionTitle: activeDecision.title,
      status: targetStatus,
      note: decisionNote.trim(),
      actor: actorName.trim(),
      owner: activeDecision.owner,
    };

    setDecisionLogs((prev) => [newLog, ...prev]);
    setActiveDecision(null);
  };

  const filteredDecisions = decisions.filter((item) => {
    const matchScenario =
      scenarioFilter === "all" || item.scenario === scenarioFilter;
    const matchLevel = levelFilter === "all" || item.level === levelFilter;
    return matchScenario && matchLevel;
  });

  const levelLabel = (level: DecisionLevel) => {
    if (level === "operasional") return "OPERASIONAL";
    if (level === "taktis") return "TAKTIS";
    return "STRATEGIS";
  };

  const statusMeta = (status: DecisionStatus) => {
    switch (status) {
      case "approved":
        return { label: "Disetujui", dot: "bg-[#15803d]", text: "text-[#15803d]" };
      case "completed":
        return { label: "Selesai", dot: "bg-[#2d2a70]", text: "text-[#2d2a70]" };
      case "deferred":
        return { label: "Ditunda (Exception)", dot: "bg-[#d97706]", text: "text-[#b45309]" };
      default:
        return { label: "Rekomendasi", dot: "bg-[#6b7280]", text: "text-[#4b5563]" };
    }
  };

  return (
    <section id="decision-support-section" className="space-y-5">
      <Card>
        {/* Header + Scenario Switcher */}
        <CardHeader className="mb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-[15px] font-bold text-[#111827]">
                Dukungan Keputusan (Decision Support)
              </CardTitle>
              <CardDescription className="text-xs text-[#6b7280] mt-0.5">
                Rekomendasi keputusan Operasional, Taktis, dan Strategis saat terjadi lonjakan volume maupun target tidak tercapai.
              </CardDescription>
            </div>

            <div className="inline-flex rounded-lg border border-[#e2e6f0] bg-[#f4f5f9] p-0.5 self-start sm:self-auto text-xs">
              {(
                [
                  { id: "all", label: "Semua" },
                  { id: "increase", label: "Saat Kenaikan" },
                  { id: "shortfall", label: "Target Tak Tercapai" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScenarioFilter(tab.id)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    scenarioFilter === tab.id
                      ? "bg-[#2d2a70] text-white"
                      : "text-[#4b5563] hover:text-[#111827]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          {/* Interactive Target vs Realization Evaluation Strip */}
          <div className="rounded-lg border border-[#e2e6f0] bg-[#f8f9fc] p-4 space-y-3.5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6b7280]">
                  Evaluasi Target Bulanan:
                </span>
                <span className="font-mono font-bold text-[#111827] tabular-nums">
                  Realisasi {formatNumber(simulatedRealization, 2)} Jt vs Target{" "}
                  {formatNumber(monthlyTarget, 2)} Jt
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#2d2a70] tabular-nums">
                  (Capaian {formatNumber(achievementPct, 1)}% ·{" "}
                  {variance >= 0 ? "+" : ""}
                  {formatNumber(variance, 2)} Jt)
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    setMonthlyTarget(45.0);
                    setSimulatedRealization(48.9);
                    setScenarioFilter("increase");
                  }}
                  className="rounded-md border border-[#d8dce8] bg-white px-2.5 py-1 font-semibold text-[#2d2a70] hover:border-[#2d2a70] transition-colors"
                >
                  Juli (48,9 Jt)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMonthlyTarget(45.0);
                    setSimulatedRealization(39.4);
                    setScenarioFilter("shortfall");
                  }}
                  className="rounded-md border border-[#d8dce8] bg-white px-2.5 py-1 font-semibold text-[#b45309] hover:border-[#d97706] transition-colors"
                >
                  Februari (39,4 Jt)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMonthlyTarget(45.0);
                    setSimulatedRealization(36.5);
                    setScenarioFilter("shortfall");
                  }}
                  className="rounded-md border border-[#d8dce8] bg-white px-2.5 py-1 font-semibold text-[#dc2626] hover:border-[#dc2626] transition-colors"
                >
                  Defisit &lt;85%
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-center pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="text-[#4b5563] font-medium">Realisasi</span>
                    <span className="font-mono font-bold text-[#2d2a70] tabular-nums">
                      {formatNumber(simulatedRealization, 2)} Jt
                    </span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={55}
                    step={0.1}
                    value={simulatedRealization}
                    onChange={(e) =>
                      setSimulatedRealization(parseFloat(e.target.value))
                    }
                    className="w-full accent-[#2d2a70] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="text-[#4b5563] font-medium">Target</span>
                    <span className="font-mono font-bold text-[#111827] tabular-nums">
                      {formatNumber(monthlyTarget, 2)} Jt
                    </span>
                  </div>
                  <input
                    type="range"
                    min={35}
                    max={50}
                    step={0.5}
                    value={monthlyTarget}
                    onChange={(e) =>
                      setMonthlyTarget(parseFloat(e.target.value))
                    }
                    className="w-full accent-[#f16623] cursor-pointer"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-[#e2e6f0] pt-3 lg:pt-0 lg:pl-4 text-xs">
                <div className="flex items-center gap-2 font-bold">
                  <span
                    className={`inline-block h-2 w-2 rounded-full ${
                      simulatorState === "surge"
                        ? "bg-[#f16623]"
                        : simulatorState === "on_track"
                        ? "bg-[#15803d]"
                        : simulatorState === "warning_shortfall"
                        ? "bg-[#d97706]"
                        : "bg-[#dc2626]"
                    }`}
                  />
                  <span
                    className={
                      simulatorState === "surge"
                        ? "text-[#d9531e]"
                        : simulatorState === "on_track"
                        ? "text-[#15803d]"
                        : simulatorState === "warning_shortfall"
                        ? "text-[#b45309]"
                        : "text-[#dc2626]"
                    }
                  >
                    {simulatorState === "surge" &&
                      "Lonjakan Kapasitas — Aktifkan DEC-01 & DEC-02"}
                    {simulatorState === "on_track" &&
                      "Capaian Optimal (On-Track) — Operasi Reguler"}
                    {simulatorState === "warning_shortfall" &&
                      "Warning: Target Belum Tercapai (RULE-02 / RULE-05)"}
                    {simulatorState === "critical_shortfall" &&
                      "Critical Shortfall (<85% Target) — Aktifkan DEC-04 & DEC-05"}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#4b5563] leading-relaxed">
                  {simulatorState === "surge" &&
                    "Operasikan KA Tambahan (Fakultatif), pendekkan headway KRL 3–5 menit, tambah petugas peron, dan majukan perawatan sarana di Balai Yasa."}
                  {simulatorState === "on_track" &&
                    "Realisasi berada pada rentang 95%–105% dari target. Pertahankan jadwal perjalanan reguler, ketepatan waktu (OTP), dan pemeliharaan terjadwal."}
                  {simulatorState === "warning_shortfall" &&
                    "Audit okupansi lintas cabang, cek OTP, dan rilis promo tarif off-peak (DEC-04). Jika faktor kalender 28 hari (Februari), catat Exception di Audit Log."}
                  {simulatorState === "critical_shortfall" &&
                    "Eskalasi ke Direksi & Divisi Niaga, lakukan efisiensi formasi rangkaian (right-sizing) pada lintas sepi (DEC-05), dan evaluasi menyeluruh layanan."}
                </p>
              </div>
            </div>
          </div>

          {/* Minimalist Level Filter */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-medium text-[#6b7280] mr-1">
                Level Manajemen:
              </span>
              {(
                [
                  { id: "all", label: "Semua" },
                  { id: "operasional", label: "Operasional" },
                  { id: "taktis", label: "Taktis" },
                  { id: "strategis", label: "Strategis" },
                ] as const
              ).map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setLevelFilter(lvl.id)}
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    levelFilter === lvl.id
                      ? "border-[#2d2a70] bg-[#2d2a70] text-white"
                      : "border-[#e2e6f0] bg-white text-[#4b5563] hover:border-[#cfd5e5]"
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-[#6b7280]">
              {filteredDecisions.length} keputusan ditampilkan
            </span>
          </div>

          {/* Clean Executive Decision Cards — ZERO lightning bolts, ZERO stacked pill soup */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredDecisions.map((item) => {
              const st = statusMeta(item.status);
              const isIncrease = item.scenario === "increase";

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col justify-between overflow-hidden rounded-lg border border-[#e2e6f0] bg-white p-4 pl-5 transition-colors hover:border-[#cfd5e5]`}
                >
                  {/* 3px Left Semantic Bar: KAI Navy for Increase, KAI Orange for Shortfall */}
                  <div
                    className={`absolute inset-y-0 left-0 w-[3px] ${
                      isIncrease ? "bg-[#2d2a70]" : "bg-[#f16623]"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="space-y-2.5">
                    {/* Clean single-line typographic metadata + single status dot */}
                    <div className="flex items-center justify-between gap-2 text-[10px]">
                      <span
                        className={`font-mono font-semibold tracking-wide ${
                          isIncrease ? "text-[#6b7280]" : "text-[#d9531e]"
                        }`}
                      >
                        {item.id} · {levelLabel(item.level)} · {item.linkedRuleId}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold shrink-0 ${st.text}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                        {st.label}
                      </span>
                    </div>

                    <h3 className="text-[13px] font-bold text-[#111827] leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-[11px] leading-relaxed text-[#4b5563]">
                      {item.description}
                    </p>

                    <div className="border-t border-[#f1f3f8] pt-2.5 space-y-1 text-[11px]">
                      <div className="text-[#6b7280]">
                        <span className="font-semibold text-[#374151]">Dampak:</span>{" "}
                        {item.expectedImpact}
                      </div>
                      <div className="font-semibold text-[#2d2a70]">
                        PIC: {item.owner}
                      </div>
                    </div>
                  </div>

                  {/* Clean Action Buttons */}
                  <div className="mt-4 flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => openDecisionModal(item, "approved")}
                      className={`flex-1 rounded-md px-3 py-1.5 text-[11px] font-semibold text-white transition-colors ${
                        isIncrease
                          ? "bg-[#2d2a70] hover:bg-[#1f1d54]"
                          : "bg-[#f16623] hover:bg-[#d9531e]"
                      }`}
                    >
                      {isIncrease ? "Setujui Keputusan" : "Aktifkan Mitigasi"}
                    </button>
                    <button
                      type="button"
                      onClick={() => openDecisionModal(item, "deferred")}
                      className="rounded-md border border-[#d8dce8] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#4b5563] hover:bg-[#f8f9fc] transition-colors"
                    >
                      {isIncrease ? "Tunda" : "Exception"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Decision Audit Log */}
          <div className="border-t border-[#e2e6f0] pt-5">
            <div className="mb-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.06em] text-[#4b5563]">
                Riwayat Pengambilan Keputusan (Decision Log)
              </h3>
            </div>
            <div className="overflow-x-auto rounded-lg border border-[#eceef4]">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead className="border-b border-[#eceef4] bg-[#f8f9fc] text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">
                  <tr>
                    <th className="px-4 py-2.5">Waktu &amp; ID</th>
                    <th className="px-4 py-2.5">Keputusan</th>
                    <th className="px-4 py-2.5">Status</th>
                    <th className="px-4 py-2.5">Dasar &amp; Catatan</th>
                    <th className="px-4 py-2.5">Pengambil Keputusan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eceef4] bg-white">
                  {decisionLogs.map((log) => {
                    const st = statusMeta(log.status);
                    return (
                      <tr key={log.id} className="hover:bg-[#f8f9fc]">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="font-mono font-semibold text-[#111827]">
                            {log.id}
                          </div>
                          <div className="text-[10px] text-[#9ca3af]">
                            {log.timestamp}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-mono text-[10px] font-semibold text-[#6b7280]">
                            {log.decisionId}
                          </span>
                          <div className="font-semibold text-[#111827]">
                            {log.decisionTitle}
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1.5 font-semibold ${st.text}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                            {st.label}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-[#4b5563] max-w-md leading-relaxed">
                          {log.note}
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-semibold text-[#111827]">
                            {log.actor}
                          </div>
                          <div className="text-[10px] text-[#2d2a70]">
                            {log.owner}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modal Pencatatan Keputusan */}
      {activeDecision && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-xl border border-[#e2e6f0] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-[#eceef4] pb-3">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">
                  {targetStatus === "approved"
                    ? "Konfirmasi Persetujuan Keputusan"
                    : "Pencatatan Penundaan / Exception"}
                </div>
                <h3 className="mt-1 text-base font-bold text-[#111827]">
                  {activeDecision.id}: {activeDecision.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveDecision(null)}
                className="rounded-lg p-1 text-[#9ca3af] hover:bg-[#f4f5f9] hover:text-[#111827]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveDecision} className="mt-4 space-y-3.5 text-xs">
              {formError && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 font-semibold text-red-700">
                  {formError}
                </div>
              )}

              <div className="rounded-lg bg-[#f8f9fc] p-3 text-[11px] text-[#4b5563] border border-[#eceef4]">
                <div>
                  <strong>Pemicu:</strong> {activeDecision.triggerCondition}
                </div>
                <div className="mt-1">
                  <strong>Unit Pelaksana (PIC):</strong> {activeDecision.owner}
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#374151] mb-1">
                  Nama Pengambil Keputusan / Pelapor *
                </label>
                <input
                  type="text"
                  value={actorName}
                  onChange={(e) => setActorName(e.target.value)}
                  className="w-full rounded-lg border border-[#d8dce8] px-3 py-2 text-[#111827] outline-none focus:border-[#2d2a70]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#374151] mb-1">
                  {targetStatus === "approved"
                    ? "Instruksi / Dasar Persetujuan Keputusan (Wajib Dicatat) *"
                    : "Alasan Penundaan / Exception (Wajib Dicatat) *"}
                </label>
                <textarea
                  rows={3}
                  value={decisionNote}
                  onChange={(e) => setDecisionNote(e.target.value)}
                  placeholder={
                    targetStatus === "approved"
                      ? "Contoh: Disetujui penambahan 6 KA fakultatif mulai minggu depan sesuai data puncak..."
                      : "Contoh: Ditunda karena penurunan hanya faktor kalender 28 hari di Februari..."
                  }
                  className="w-full rounded-lg border border-[#d8dce8] p-3 text-[#111827] outline-none focus:border-[#2d2a70]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#eceef4]">
                <button
                  type="button"
                  onClick={() => setActiveDecision(null)}
                  className="rounded-lg border border-[#d8dce8] px-4 py-2 font-semibold text-[#4b5563] hover:bg-[#f8f9fc]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#2d2a70] px-4 py-2 font-semibold text-white hover:bg-[#1f1d54]"
                >
                  Simpan &amp; Catat Keputusan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
