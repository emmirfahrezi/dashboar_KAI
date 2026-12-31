"use client";

import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Compass,
  TrendingUp,
  TrendingDown,
  Zap,
  Layers,
  Building2,
  CheckCircle2,
  Clock,
  AlertTriangle,
  SlidersHorizontal,
  UserCheck,
  FileCheck2,
  ArrowUpRight,
  ShieldAlert,
  X,
} from "lucide-react";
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
    title: "Pengoperasian KA Tambahan (Fakultatif) & Rekayasa Headway KRL",
    scenario: "increase",
    level: "operasional",
    linkedRuleId: "RULE-01",
    triggerCondition: "Lonjakan Bulanan > 47,00 Jt (Juli 48,90 Jt & Okt 47,10 Jt)",
    description:
      "Menambah perjalanan KA jarak jauh fakultatif, memperpendek headway KRL jam sibuk menjadi 3–5 menit, serta menyiagakan petugas crowd control di stasiun transit padat (Manggarai, Sudirman, Gambir, Pasar Senen).",
    expectedImpact:
      "Menurunkan kepadatan peron hingga 25% dan menjaga okupansi gerbong tetap dalam batas aman.",
    owner: "Direktorat Operasi & Pusdalopka KAI",
    timeframe: "Jangka Pendek (Harian – Mingguan)",
    status: "approved",
    lastUpdated: "2026-10-31 09:20 WIB",
  },
  {
    id: "DEC-02",
    title: "Percepatan Jadwal Perawatan Sarana (Preventive Maintenance) & Feeder",
    scenario: "increase",
    level: "taktis",
    linkedRuleId: "RULE-04",
    triggerCondition: "Pertumbuhan Tahunan YoY > +10% (Proyeksi +10,43% di 2026)",
    description:
      "Memajukan jadwal perawatan berkala lokomotif/gerbong di Balai Yasa sebelum puncak liburan, mengoptimalkan alokasi subkelas tiket, serta menyelaraskan jadwal feeder antarmoda (MRT, LRT, TransJakarta).",
    expectedImpact:
      "Kesiapan armada 99%+ saat peak season (zero breakdown) dan distribusi arus keluar stasiun lebih lancar.",
    owner: "Direktorat Sarana & Divisi Niaga",
    timeframe: "Jangka Menengah (Bulanan – Kuartalan)",
    status: "recommended",
    lastUpdated: "2026-10-30 17:00 WIB",
  },
  {
    id: "DEC-03",
    title: "Investasi Pengadaan Rangkaian KRL Baru & Kapasitas Jalur Rel",
    scenario: "increase",
    level: "strategis",
    linkedRuleId: "RULE-03",
    triggerCondition: "Tren 12 Tahun +60,1% & Beban KRL Jabodetabek 65,03%",
    description:
      "Mengalokasikan belanja modal (Capex) untuk peremajaan dan pengadaan rangkaian KRL berkapasitas besar, elektrifikasi jalur baru, pembaruan persinyalan, serta perluasan peron stasiun sentral.",
    expectedImpact:
      "Menambah daya tampung jangka panjang hingga >550 juta perjalanan/tahun secara berkelanjutan.",
    owner: "Direksi KAI & KAI Commuter (KCI)",
    timeframe: "Jangka Panjang (1 – 5 Tahun)",
    status: "approved",
    lastUpdated: "2026-10-28 13:15 WIB",
  },
  {
    id: "DEC-04",
    title: "Audit Okupansi Lintas Cabang, Evaluasi OTP & Promo Tarif Off-Peak",
    scenario: "shortfall",
    level: "operasional",
    linkedRuleId: "RULE-02",
    triggerCondition: "Target Tidak Tercapai (< 90% Target) atau Penurunan MoM < -5%",
    description:
      "Melakukan audit ketepatan waktu (On-Time Performance/OTP) pada lintas dengan okupansi menurun, merilis program promo tarif di jam/hari sepi (off-peak), dan kampanye bundling wisata antarkota.",
    expectedImpact:
      "Mendorong pemulihan tingkat keterisian kursi +8% hingga +12% pada bulan berikutnya.",
    owner: "Divisi Niaga & Pemasaran Penumpang",
    timeframe: "Jangka Pendek (Segera / 2–4 Minggu)",
    status: "recommended",
    lastUpdated: "2026-10-15 15:00 WIB",
  },
  {
    id: "DEC-05",
    title: "Efisiensi Formasi Rangkaian (Right-Sizing) & Peninjauan Jadwal Sepi",
    scenario: "shortfall",
    level: "taktis",
    linkedRuleId: "RULE-05",
    triggerCondition: "Realisasi Kumulatif < 85% Target atau Kontraksi YoY < 0%",
    description:
      "Menyesuaikan jumlah gerbong per rangkaian (right-sizing) pada rute berokupansi rendah agar biaya operasional energi dan awak sarana tetap terkendali tanpa mengorbankan konektivitas layanan.",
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
    decisionTitle: "Pengoperasian KA Tambahan (Fakultatif) & Rekayasa Headway KRL",
    status: "approved",
    note: "Disetujui untuk dijalankan pada rute padat Jawa & koridor KRL Jabodetabek menyusul realisasi Oktober 47,10 Jt.",
    actor: "Emmir Fahrezi (Analis Utama)",
    owner: "Direktorat Operasi & Pusdalopka KAI",
  },
  {
    id: "DLOG-01",
    timestamp: "2026-10-28 13:15 WIB",
    decisionId: "DEC-03",
    decisionTitle: "Investasi Pengadaan Rangkaian KRL Baru & Kapasitas Jalur Rel",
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

  // Interactive Target vs Realization Simulator (What-If DSS)
  const [simulatedRealization, setSimulatedRealization] = useState<number>(48.9);
  const [monthlyTarget, setMonthlyTarget] = useState<number>(45.0);

  // Modal for approving / recording a decision
  const [activeDecision, setActiveDecision] =
    useState<DecisionRecommendation | null>(null);
  const [targetStatus, setTargetStatus] = useState<DecisionStatus>("approved");
  const [decisionNote, setDecisionNote] = useState("");
  const [actorName, setActorName] = useState("Emmir Fahrezi (Analis Utama)");
  const [formError, setFormError] = useState("");

  const achievementPct = (simulatedRealization / monthlyTarget) * 100;
  const variance = simulatedRealization - monthlyTarget;

  const simulatorState: "surge" | "on_track" | "warning_shortfall" | "critical_shortfall" =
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

  const levelBadge = (level: DecisionLevel) => {
    if (level === "operasional") {
      return {
        label: "Operasional (Jangka Pendek)",
        icon: <Zap className="h-3 w-3" />,
        className: "bg-[#e8f5ef] text-[#145d47] border-[#cbe8db]",
      };
    }
    if (level === "taktis") {
      return {
        label: "Taktis (Jangka Menengah)",
        icon: <Layers className="h-3 w-3" />,
        className: "bg-amber-50 text-amber-800 border-amber-200",
      };
    }
    return {
      label: "Strategis (Jangka Panjang)",
      icon: <Building2 className="h-3 w-3" />,
      className: "bg-[#0e261f] text-[#5fe0b0] border-[#2b5949]",
    };
  };

  const statusBadge = (status: DecisionStatus) => {
    switch (status) {
      case "approved":
        return {
          label: "Disetujui & Berjalan",
          className: "bg-[#e8f5ef] text-[#145d47] border-[#cbe8db]",
        };
      case "completed":
        return {
          label: "Selesai Dieksekusi",
          className: "bg-[#0e261f] text-[#5fe0b0] border-[#2b5949]",
        };
      case "deferred":
        return {
          label: "Ditunda (Exception)",
          className: "bg-amber-100 text-amber-900 border-amber-300",
        };
      default:
        return {
          label: "Rekomendasi Aktif",
          className: "bg-slate-100 text-slate-700 border-slate-200",
        };
    }
  };

  return (
    <section id="decision-support-section" className="space-y-5">
      {/* Section Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#0e261f] text-[#5fe0b0]">
              <Compass className="h-3.5 w-3.5" />
            </div>
            <h2 className="text-base font-bold tracking-tight text-slate-900">
              Pusat Dukungan Keputusan (Decision Support)
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Rekomendasi keputusan <strong>Operasional, Taktis, dan Strategis</strong> saat terjadi lonjakan penumpang maupun saat target tidak tercapai.
          </p>
        </div>

        {/* Scenario Filter Pills */}
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-2xs self-start sm:self-auto text-xs">
          {(
            [
              { id: "all", label: "Semua Skenario" },
              { id: "increase", label: "Saat Kenaikan ↑" },
              { id: "shortfall", label: "Target Tidak Tercapai ↓" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScenarioFilter(tab.id)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${
                scenarioFilter === tab.id
                  ? "bg-[#133c30] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive What-If Target vs Realization Simulator */}
      <Card className="border border-slate-200/90 bg-white">
        <CardHeader className="mb-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#e8f5ef] text-[#145d47]">
                <SlidersHorizontal className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-sm font-bold text-slate-900">
                  Simulasi Evaluasi Target vs Realisasi Bulanan
                </CardTitle>
                <CardDescription className="text-xs">
                  Uji skenario kenaikan atau target tidak tercapai untuk melihat rekomendasi keputusan & alert otomatis.
                </CardDescription>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <button
                type="button"
                onClick={() => {
                  setMonthlyTarget(45.0);
                  setSimulatedRealization(48.9);
                  setScenarioFilter("increase");
                }}
                className="rounded-lg border border-[#cbe8db] bg-[#e8f5ef] px-2.5 py-1 font-bold text-[#145d47] hover:bg-[#d5ede2] transition-colors"
              >
                Skenario Juli 2026 (48,9 Jt ↑)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMonthlyTarget(45.0);
                  setSimulatedRealization(39.4);
                  setScenarioFilter("shortfall");
                }}
                className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 font-bold text-amber-800 hover:bg-amber-100 transition-colors"
              >
                Skenario Februari (39,4 Jt ↓)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMonthlyTarget(45.0);
                  setSimulatedRealization(36.5);
                  setScenarioFilter("shortfall");
                }}
                className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 font-bold text-rose-700 hover:bg-rose-100 transition-colors"
              >
                Defisit Kritis (&lt;85% Target)
              </button>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-center">
            {/* Sliders */}
            <div className="space-y-3 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-600">
                    Realisasi Penumpang Bulanan:
                  </span>
                  <span className="font-mono font-extrabold text-[#145d47]">
                    {formatNumber(simulatedRealization, 2)} Juta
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
                  className="w-full accent-[#145d47] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-600">
                    Target Bulanan Manajemen:
                  </span>
                  <span className="font-mono font-bold text-slate-800">
                    {formatNumber(monthlyTarget, 2)} Juta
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
                  className="w-full accent-[#0e261f] cursor-pointer"
                />
              </div>
            </div>

            {/* Dynamic Decision Output Banner */}
            <div className="lg:col-span-7">
              <div
                className={`rounded-2xl border p-4 text-xs transition-all ${
                  simulatorState === "surge"
                    ? "border-[#cbe8db] bg-[#e6f4ee] text-[#173e30]"
                    : simulatorState === "on_track"
                    ? "border-slate-200 bg-slate-50 text-slate-800"
                    : simulatorState === "warning_shortfall"
                    ? "border-amber-200 bg-amber-50/70 text-amber-950"
                    : "border-rose-200 bg-rose-50/80 text-rose-950"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-extrabold text-sm">
                    {simulatorState === "surge" && (
                      <>
                        <TrendingUp className="h-4 w-4 text-[#145d47]" />
                        <span>Lonjakan Kapasitas — Aktifkan Keputusan Ekspansi</span>
                      </>
                    )}
                    {simulatorState === "on_track" && (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-[#145d47]" />
                        <span>Sesuai Target (On-Track) — Operasi Normal</span>
                      </>
                    )}
                    {simulatorState === "warning_shortfall" && (
                      <>
                        <AlertTriangle className="h-4 w-4 text-amber-600" />
                        <span>Warning: Target Belum Tercapai (RULE-02 / RULE-05)</span>
                      </>
                    )}
                    {simulatorState === "critical_shortfall" && (
                      <>
                        <ShieldAlert className="h-4 w-4 text-rose-600" />
                        <span>Critical Shortfall Alert (&lt;85% Target)</span>
                      </>
                    )}
                  </div>

                  <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-extrabold shadow-2xs border border-black/5">
                    Capaian: {formatNumber(achievementPct, 1)}% ({variance >= 0 ? "+" : ""}
                    {formatNumber(variance, 2)} Jt)
                  </span>
                </div>

                <p className="mt-2 leading-relaxed">
                  {simulatorState === "surge" &&
                    "Keputusan yang didukung: Operasikan KA Tambahan (Fakultatif), pendekkan headway KRL 3–5 menit, tambah personel peron, dan majukan perawatan sarana Balai Yasa (DEC-01 & DEC-02)."}
                  {simulatorState === "on_track" &&
                    "Realisasi berada pada rentang optimal (95%–105% dari target). Pertahankan jadwal perjalanan reguler, pemantauan OTP, dan perawatan sarana terjadwal."}
                  {simulatorState === "warning_shortfall" &&
                    "Keputusan yang didukung: Audit okupansi rute cabang, cek ketepatan waktu (OTP), dan rilis promo tarif off-peak (DEC-04). Jika faktor kalender 28 hari (Februari), catat Exception resmi di Audit Log."}
                  {simulatorState === "critical_shortfall" &&
                    "Keputusan yang didukung: Eskalasi ke Direksi & Divisi Niaga, lakukan efisiensi formasi rangkaian (right-sizing) pada lintas sepi (DEC-05), serta evaluasi menyeluruh gangguan layanan."}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Level Filter Sub-bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-semibold text-slate-500 mr-1">
            Level Keputusan:
          </span>
          {(
            [
              { id: "all", label: "Semua Level" },
              { id: "operasional", label: "Operasional" },
              { id: "taktis", label: "Taktis" },
              { id: "strategis", label: "Strategis" },
            ] as const
          ).map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => setLevelFilter(lvl.id)}
              className={`rounded-full border px-3 py-1 text-[11px] font-bold transition-all ${
                levelFilter === lvl.id
                  ? "border-[#145d47] bg-[#145d47] text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>

        <span className="text-[11px] text-slate-500">
          Menampilkan <strong>{filteredDecisions.length}</strong> rekomendasi keputusan
        </span>
      </div>

      {/* Decision Matrix Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filteredDecisions.map((item) => {
          const lvl = levelBadge(item.level);
          const st = statusBadge(item.status);
          const isIncrease = item.scenario === "increase";

          return (
            <Card
              key={item.id}
              className="flex flex-col justify-between border border-slate-200/90 bg-white p-5 transition-all hover:border-[#145d47]/40 hover:shadow-sm"
            >
              <div className="space-y-3">
                {/* Top badges */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-lg bg-[#0e261f] px-2 py-0.5 font-mono text-[10px] font-bold text-[#5fe0b0]">
                      {item.id}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${lvl.className}`}
                    >
                      {lvl.icon}
                      {lvl.label}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                        isIncrease
                          ? "border-[#cbe8db] bg-[#e8f5ef] text-[#145d47]"
                          : "border-rose-200 bg-rose-50 text-rose-700"
                      }`}
                    >
                      {isIncrease ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {isIncrease ? "Saat Kenaikan" : "Target Tidak Tercapai"}
                    </span>
                  </div>

                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${st.className}`}
                  >
                    {st.label}
                  </span>
                </div>

                {/* Title & Trigger */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-slate-500">
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-700">
                      {item.linkedRuleId}
                    </span>
                    <span>Pemicu: {item.triggerCondition}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>

                {/* Impact & Owner Grid */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 rounded-xl bg-[#f8faf9] border border-slate-100 p-3 text-[11px]">
                  <div>
                    <div className="flex items-center gap-1 font-bold text-slate-700">
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#145d47]" />
                      <span>Dampak Diharapkan</span>
                    </div>
                    <p className="mt-0.5 text-slate-600 leading-relaxed">
                      {item.expectedImpact}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 font-bold text-slate-700">
                      <UserCheck className="h-3.5 w-3.5 text-[#145d47]" />
                      <span>Pengambil Keputusan (PIC)</span>
                    </div>
                    <p className="mt-0.5 font-semibold text-[#145d47]">
                      {item.owner}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Horizon: {item.timeframe}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <div className="flex items-center gap-1 text-[10px] text-slate-400">
                  <Clock className="h-3 w-3" />
                  <span>Update: {item.lastUpdated}</span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openDecisionModal(item, "approved")}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#145d47] px-3 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#0e261f]"
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    <span>Setujui Keputusan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openDecisionModal(item, "deferred")}
                    className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-900 transition-colors hover:bg-amber-100"
                  >
                    <AlertTriangle className="h-3 w-3 text-amber-700" />
                    <span>Tunda / Exception</span>
                  </button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Log Persetujuan Keputusan Manajemen */}
      <Card>
        <CardHeader className="mb-3">
          <div className="flex items-center gap-2">
            <FileCheck2 className="h-4 w-4 text-[#145d47]" />
            <CardTitle>Riwayat Pengambilan Keputusan (Decision Log)</CardTitle>
          </div>
          <CardDescription>
            Setiap persetujuan maupun penundaan keputusan dari dashboard terekam sebagai bukti akuntabilitas manajemen.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs">
              <thead className="border-b border-slate-200 bg-[#f8faf9] text-[11px] font-bold uppercase tracking-wider text-slate-700">
                <tr>
                  <th className="px-4 py-2.5">Waktu & ID</th>
                  <th className="px-4 py-2.5">Keputusan</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5">Dasar & Catatan Keputusan</th>
                  <th className="px-4 py-2.5">Pengambil Keputusan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {decisionLogs.map((log) => {
                  const st = statusBadge(log.status);
                  return (
                    <tr
                      key={log.id}
                      className="transition-colors hover:bg-[#f0f4f2]/50"
                    >
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="font-mono font-bold text-slate-900">
                          {log.id}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {log.timestamp}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-700">
                          {log.decisionId}
                        </span>
                        <div className="mt-0.5 font-semibold text-slate-800">
                          {log.decisionTitle}
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${st.className}`}
                        >
                          {st.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600 max-w-md leading-relaxed">
                        {log.note}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-800">
                          {log.actor}
                        </div>
                        <div className="text-[10px] text-[#145d47]">
                          {log.owner}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Modal Pencatatan Keputusan */}
      {activeDecision && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                    targetStatus === "approved"
                      ? "bg-[#e8f5ef] text-[#145d47]"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {targetStatus === "approved"
                    ? "Konfirmasi Persetujuan Keputusan"
                    : "Catat Penundaan / Exception Keputusan"}
                </span>
                <h3 className="mt-1 text-base font-bold text-slate-900">
                  {activeDecision.id}: {activeDecision.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveDecision(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveDecision} className="mt-4 space-y-3.5 text-xs">
              {formError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 font-semibold text-rose-700">
                  {formError}
                </div>
              )}

              <div className="rounded-xl bg-slate-50 p-3 text-[11px] text-slate-600 border border-slate-200/70">
                <div>
                  <strong>Pemicu:</strong> {activeDecision.triggerCondition}
                </div>
                <div className="mt-1">
                  <strong>Unit Pelaksana (PIC):</strong> {activeDecision.owner}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Nama Pengambil Keputusan / Pelapor *
                </label>
                <input
                  type="text"
                  value={actorName}
                  onChange={(e) => setActorName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 outline-none focus:border-[#145d47]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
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
                  className="w-full rounded-xl border border-slate-200 p-3 text-slate-800 outline-none focus:border-[#145d47]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveDecision(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#0e261f] px-4 py-2 font-bold text-white hover:bg-[#145d47]"
                >
                  Simpan & Catat Keputusan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
