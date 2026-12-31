"use client";

import React from "react";
import { CompareYear } from "@/types/dashboard";
import { KaiLogo } from "@/components/ui/kai-logo";
import {
  LayoutDashboard,
  BarChart2,
  Layers,
  Compass,
  Bell,
  Database,
  ChevronDown,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type SidebarTab =
  | "dashboard"
  | "reports"
  | "explore"
  | "decisions"
  | "alerts"
  | "settings";

interface DashboardSidebarProps {
  activeTab: SidebarTab;
  setActiveTab: (tab: SidebarTab) => void;
  compareYear: CompareYear;
  setCompareYear: (year: CompareYear) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function DashboardSidebar({
  activeTab,
  setActiveTab,
  compareYear,
  setCompareYear,
  isOpen,
  onClose,
}: DashboardSidebarProps) {
  const navItems: Array<{
    id: SidebarTab;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "dashboard",
      label: "Ringkasan Eksekutif",
      icon: <LayoutDashboard className="h-4 w-4" />,
    },
    {
      id: "reports",
      label: "Pola Bulanan & Puncak",
      icon: <BarChart2 className="h-4 w-4" />,
    },
    {
      id: "explore",
      label: "Komposisi Antarmoda",
      icon: <Layers className="h-4 w-4" />,
    },
    {
      id: "decisions",
      label: "Dukungan Keputusan",
      icon: <Compass className="h-4 w-4" />,
    },
    {
      id: "alerts",
      label: "Rule Alert & Audit Log",
      icon: <Bell className="h-4 w-4" />,
    },
    {
      id: "settings",
      label: "Sumber Data BPS",
      icon: <Database className="h-4 w-4" />,
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs lg:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* Fixed Sidebar — PT KAI Deep Navy (#1A1D4E) */}
      <aside
        className={cn(
          "fixed top-0 bottom-0 left-0 z-40 flex w-62 flex-col justify-between bg-[#1a1d4e] px-5 py-6 text-white transition-transform duration-300 ease-in-out shadow-2xl lg:shadow-none overflow-y-auto border-r border-[#272b66]",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex flex-col space-y-6">
          {/* Brand Logo Area — Official PT KAI Wordmark */}
          <div className="flex items-center justify-between pb-4 border-b border-[#2b306e]">
            <div className="flex items-center gap-3">
              <KaiLogo variant="dark" className="h-7 w-auto" />
              <div className="border-l border-[#353b80] pl-2.5">
                <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a5accf] leading-tight">
                  Mobility
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a5accf] leading-tight">
                  Analytics
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup navigasi"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#252968] text-[#a5accf] hover:text-white lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Primary Navigation */}
          <div className="space-y-2">
            <div className="px-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7c84b2]">
              Menu Utama
            </div>

            <nav className="space-y-1">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      onClose();
                    }}
                    className={cn(
                      "relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition-colors duration-150 text-left",
                      isActive
                        ? "bg-[#252968] font-semibold text-white"
                        : "font-medium text-[#b4bbe0] hover:bg-[#22265e] hover:text-white"
                    )}
                  >
                    {/* 3px KAI Orange active rail indicator */}
                    {isActive && (
                      <span
                        className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r bg-[#f16623]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={
                        isActive ? "text-[#f16623]" : "text-[#858db8]"
                      }
                    >
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Year Filter */}
          <div className="space-y-2 border-t border-[#2b306e] pt-5">
            <label
              htmlFor="kai-year-select"
              className="block px-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7c84b2]"
            >
              Tahun Analisis
            </label>

            <div className="relative">
              <select
                id="kai-year-select"
                value={compareYear}
                onChange={(e) =>
                  setCompareYear(Number(e.target.value) as CompareYear)
                }
                className="w-full appearance-none rounded-lg border border-[#363b82] bg-[#22265e] px-3 py-2.5 text-xs font-semibold text-white outline-none transition-colors hover:border-[#4b52a8] focus:border-[#f16623] cursor-pointer"
              >
                <option value={2026} className="bg-[#1a1d4e] text-white">
                  2026 (s.d. Okt)
                </option>
                <option value={2025} className="bg-[#1a1d4e] text-white">
                  2025
                </option>
                <option value={2024} className="bg-[#1a1d4e] text-white">
                  2024
                </option>
                <option value={2023} className="bg-[#1a1d4e] text-white">
                  2023
                </option>
                <option value={2022} className="bg-[#1a1d4e] text-white">
                  2022
                </option>
                <option value={2019} className="bg-[#1a1d4e] text-white">
                  2019
                </option>
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#9ea5c9]">
                <ChevronDown className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>
        </div>

        {/* Minimalist Corporate Footer */}
        <div className="border-t border-[#2b306e] pt-4">
          <div className="text-[11px] font-semibold text-[#d5d9ee]">
            PT Kereta Api Indonesia (Persero)
          </div>
          <div className="mt-1 text-[10px] text-[#7c84b2]">
            Sumber resmi: WebAPI BPS ID 1426
          </div>
        </div>
      </aside>
    </>
  );
}
