"use client";

import React, { useState } from "react";
import { CompareYear } from "@/types/dashboard";
import { DashboardSidebar, SidebarTab } from "./dashboard-sidebar";
import { KPISection } from "./kpi-section";
import { AnnualCharts } from "./annual-charts";
import { MonthlyCharts } from "./monthly-charts";
import { ModesCharts } from "./modes-charts";
import { DataTableSection } from "./data-table-section";
import { InsightsSection } from "./insights-section";
import { DataSourceSection } from "./data-source-section";
import { AlertRulesSection } from "./alert-rules-section";
import { DecisionSupportSection } from "./decision-support-section";
import { DashboardFooter } from "./dashboard-footer";
import { KaiLogo } from "@/components/ui/kai-logo";
import { Bell, ArrowRight, Menu } from "lucide-react";

const PAGE_HEADERS: Record<
  SidebarTab,
  { title: string; subtitle: string }
> = {
  dashboard: {
    title: "Dinamika Penumpang Kereta Api Indonesia",
    subtitle:
      "Data resmi BPS & PT KAI (Persero) · Periode 2015–2026 (Realisasi berjalan s.d. Oktober 2026)",
  },
  reports: {
    title: "Pola Bulanan & Deteksi Puncak Mobilitas",
    subtitle:
      "Analisis pergerakan bulanan, perubahan Month-on-Month (MoM), dan akumulasi kuartal.",
  },
  explore: {
    title: "Komposisi Antarmoda & Eksplorasi Data",
    subtitle:
      "Distribusi perjalanan pada 7 kategori moda rel nasional (KRL Jabodetabek, Antarkota, MRT, LRT, Whoosh).",
  },
  decisions: {
    title: "Dukungan Keputusan (Decision Support)",
    subtitle:
      "Simulasi capaian target dan rekomendasi keputusan Operasional, Taktis, serta Strategis.",
  },
  alerts: {
    title: "Rule Alert, Action, Recipient & Audit Log",
    subtitle:
      "Pemantauan ambang batas berbasis aturan dengan pencatatan wajib untuk setiap tindakan dan exception.",
  },
  settings: {
    title: "Sumber Data Resmi BPS & Metodologi",
    subtitle:
      "Status koneksi server-to-server WebAPI BPS (ID 1426), definisi operasional, dan perlindungan data.",
  },
};

export function DashboardShell() {
  const [activeTab, setActiveTab] = useState<SidebarTab>("dashboard");
  const [compareYear, setCompareYear] = useState<CompareYear>(2026);
  const [timeHorizon, setTimeHorizon] = useState<"5" | "10" | "12">("12");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const headerInfo = PAGE_HEADERS[activeTab];

  return (
    <div className="flex min-h-screen bg-[#f6f7fa] text-[#111827]">
      {/* Fixed KAI Navy Sidebar */}
      <DashboardSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        compareYear={compareYear}
        setCompareYear={setCompareYear}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content Area (Offset by sidebar width on desktop) */}
      <div className="flex flex-1 flex-col min-w-0 lg:pl-62 overflow-x-hidden">
        {/* Mobile Floating Drawer Trigger */}
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Buka menu navigasi"
          className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-xl bg-[#2d2a70] text-white shadow-lg ring-2 ring-white transition-transform active:scale-95 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Main Workspace Container */}
        <main className="flex-1 space-y-5 p-4 sm:p-6 lg:px-8 lg:py-6 max-w-[1320px] w-full mx-auto">
          {/* Clean Executive Page Header */}
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#e2e6f0] pb-5">
            <div className="space-y-1">
              {/* Mobile KAI Logo */}
              <div className="mb-2 flex items-center gap-2 lg:hidden">
                <KaiLogo variant="light" className="h-6 w-auto" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Mobility Analytics
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111827]">
                {headerInfo.title}
              </h1>
              <p className="text-xs text-[#6b7280]">{headerInfo.subtitle}</p>
            </div>

            {/* Right Controls: Horizon Switcher + Notification + Avatar */}
            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              {activeTab === "dashboard" && (
                <div
                  className="inline-flex rounded-lg border border-[#e2e6f0] bg-white p-0.5"
                  role="group"
                  aria-label="Rentang tahun analisis"
                >
                  {(["5", "10", "12"] as const).map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setTimeHorizon(h)}
                      className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        timeHorizon === h
                          ? "bg-[#2d2a70] text-white"
                          : "text-[#6b7280] hover:text-[#111827]"
                      }`}
                    >
                      {h} Tahun
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => setActiveTab("alerts")}
                className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#e2e6f0] bg-white text-[#4b5563] hover:border-[#cfd5e5] hover:text-[#2d2a70] transition-colors"
                aria-label="Pusat Rule Alert & Audit Log"
                title="Pusat Rule Alert & Audit Log"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#f16623] ring-2 ring-white" />
              </button>

              <div
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2d2a70] text-white font-bold text-xs select-none"
                title="Emmir Fahrezi"
              >
                EF
              </div>
            </div>
          </header>

          {/* Clean Operational Notice Strip (KAI Orange Left Rail Accent) */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 rounded-lg border border-[#e2e6f0] border-l-4 border-l-[#f16623] bg-white px-4 py-3 text-xs text-[#374151]">
            <p className="leading-relaxed">
              <strong className="font-semibold text-[#111827]">
                Peringatan Kapasitas 2026:
              </strong>{" "}
              Puncak berjalan Juli (48,90 Jt) &amp; Oktober (47,10 Jt) melampaui ambang 47 Jt (
              <span className="font-mono font-semibold text-[#2d2a70]">
                RULE-01
              </span>
              ). Setiap tindakan dan pengecualian (<em>exception</em>) wajib dicatat.
            </p>

            <button
              type="button"
              onClick={() =>
                setActiveTab(activeTab === "decisions" ? "alerts" : "decisions")
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2d2a70] hover:text-[#f16623] transition-colors self-end sm:self-auto shrink-0"
            >
              <span>
                {activeTab === "decisions"
                  ? "Buka Rule Alert"
                  : "Tinjau Keputusan"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Tab 1: Ringkasan Eksekutif */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <KPISection
                scope="annual"
                compareYear={compareYear}
                timeHorizon={timeHorizon}
              />

              <AnnualCharts />

              <DecisionSupportSection />

              <AlertRulesSection />

              <DataSourceSection />
            </div>
          )}

          {/* Tab 2: Pola Bulanan & Puncak */}
          {activeTab === "reports" && (
            <div className="space-y-6">
              <KPISection scope="monthly" compareYear={compareYear} />
              <MonthlyCharts />
              <DataTableSection scope="monthly" />
            </div>
          )}

          {/* Tab 3: Komposisi Antarmoda */}
          {activeTab === "explore" && (
            <div className="space-y-6">
              <KPISection scope="modes" compareYear={compareYear} />
              <ModesCharts />
              <DataTableSection scope="annual" />
              <InsightsSection scope="annual" />
            </div>
          )}

          {/* Tab 4: Dukungan Keputusan (DSS) */}
          {activeTab === "decisions" && (
            <div className="space-y-6">
              <DecisionSupportSection />
            </div>
          )}

          {/* Tab 5: Rule Alert & Exception Audit Log */}
          {activeTab === "alerts" && (
            <div className="space-y-6">
              <AlertRulesSection />
            </div>
          )}

          {/* Tab 6: Sumber Data BPS */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <DataSourceSection />
            </div>
          )}

          <DashboardFooter />
        </main>
      </div>
    </div>
  );
}
