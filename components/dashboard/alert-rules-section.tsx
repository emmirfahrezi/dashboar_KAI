"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
  Bell,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  UserCheck,
  Zap,
  FileText,
  Plus,
  History,
  Send,
  AlertCircle,
  Clock,
  Filter,
  X,
} from "lucide-react";

export type AlertSeverity = "critical" | "warning" | "info";
export type AlertStatus = "triggered" | "action_taken" | "exception_active" | "normal";

export interface AlertRuleItem {
  id: string;
  alertName: string;
  metricScope: string;
  condition: string;
  currentValue: string;
  action: string;
  recipient: string;
  severity: AlertSeverity;
  status: AlertStatus;
  exceptionRule: string;
  lastUpdated: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  ruleId: string;
  alertName: string;
  logType: "ACTION" | "EXCEPTION" | "RULE_CREATED";
  actionTaken: string;
  exceptionReason?: string;
  recipient: string;
  actor: string;
}

const INITIAL_RULES: AlertRuleItem[] = [
  {
    id: "RULE-01",
    alertName: "Lonjakan Kapasitas Puncak Bulanan (Overcapacity Alert)",
    metricScope: "Volume Bulanan (2026)",
    condition: "Penumpang Bulanan > 47,00 Juta",
    currentValue: "Juli: 48,90 Jt & Okt: 47,10 Jt (Terpicu)",
    action: "Operasikan KA Tambahan (Fakultatif), tambah frekuensi KRL jam sibuk & siagakan personel peron stasiun utama.",
    recipient: "Direktorat Operasi & Pusdalopka KAI (pusdalopka@kai.id)",
    severity: "critical",
    status: "triggered",
    exceptionRule: "Exception berlaku apabila lonjakan terjadi pada masa Angkutan Lebaran / Libur Sekolah yang telah memiliki SK Posko Terpadu.",
    lastUpdated: "2026-10-31 08:30 WIB",
  },
  {
    id: "RULE-02",
    alertName: "Anomali Penurunan Volume Bulanan (MoM Drop Alert)",
    metricScope: "Pertumbuhan MoM (2026)",
    condition: "Penurunan MoM < -5,0% dibanding bulan sebelumnya",
    currentValue: "Februari: -6,52% (39,40 Jt vs Jan 42,15 Jt)",
    action: "Audit okupansi lintas cabang, evaluasi ketepatan waktu (OTP), dan sesuaikan tarif promo komuter/antarkota.",
    recipient: "Divisi Niaga & Pemasaran Penumpang (niaga@kai.id)",
    severity: "warning",
    status: "exception_active",
    exceptionRule: "Exception otomatis dicatat jika bulan berjalan memiliki jumlah hari kalender <= 28/29 hari (Faktor Kalender Februari).",
    lastUpdated: "2026-10-15 14:15 WIB",
  },
  {
    id: "RULE-03",
    alertName: "Konsentrasi Beban Moda Komuter (Mode Share Threshold)",
    metricScope: "Komposisi Antarmoda",
    condition: "Pangsa KRL Jabodetabek > 60,0% dari Total Nasional",
    currentValue: "65,03% (328,15 Jt dari 504,64 Jt)",
    action: "Prioritaskan peremajaan rangkaian KRL, optimalkan headway 3-5 menit & integrasi feeder stasiun transit (Manggarai/Sudirman).",
    recipient: "KAI Commuter / KCI & Divisi Prasarana (ops@krl.co.id)",
    severity: "warning",
    status: "action_taken",
    exceptionRule: "Exception diberikan selama tahap pengiriman rangkaian KRL baru dan sinkronisasi sinyal stasiun pusat.",
    lastUpdated: "2026-10-28 11:00 WIB",
  },
  {
    id: "RULE-04",
    alertName: "Pencapaian Target Pertumbuhan Tahunan (YoY Surge)",
    metricScope: "Pertumbuhan YoY (2026)",
    condition: "Pertumbuhan Tahunan YoY > +10,0%",
    currentValue: "+10,43% (Proyeksi 521,80 Jt vs 472,50 Jt)",
    action: "Jadwalkan pemeliharaan berkala sarana di Balai Yasa lebih awal untuk mengantisipasi beban puncak akhir tahun.",
    recipient: "Direktorat Sarana & Perawatan Rel (sarana@kai.id)",
    severity: "info",
    status: "triggered",
    exceptionRule: "Wajib catat jadwal pengecualian (maintenance window) agar tidak mengganggu jadwal kereta reguler.",
    lastUpdated: "2026-10-30 16:45 WIB",
  },
  {
    id: "RULE-05",
    alertName: "Target Volume Tidak Tercapai (Target Shortfall Alert)",
    metricScope: "Capaian Target Bulanan / YTD",
    condition: "Realisasi < 90% Target (Warning) atau < 85% Target (Critical)",
    currentValue: "Terpantau Aman (Realisasi Okt: 104,7% vs Target 45,0 Jt)",
    action: "Audit okupansi rute cabang, evaluasi ketepatan waktu (OTP), rilis promo tarif off-peak & efisiensi formasi rangkaian (right-sizing).",
    recipient: "Divisi Niaga & Direktorat Operasi (niaga@kai.id; eskalasi Direksi)",
    severity: "critical",
    status: "normal",
    exceptionRule: "Exception berlaku bila kekurangan target disebabkan faktor hari kalender (Februari 28 hari), force majeure/bencana jalur rel, atau penutupan proyek revitalisasi stasiun.",
    lastUpdated: "2026-10-31 08:30 WIB",
  },
];

const INITIAL_LOGS: AuditLogEntry[] = [
  {
    id: "LOG-103",
    timestamp: "2026-10-31 09:12 WIB",
    ruleId: "RULE-01",
    alertName: "Lonjakan Kapasitas Puncak Bulanan (Overcapacity Alert)",
    logType: "ACTION",
    actionTaken: "Mengaktifkan penambahan 14 perjalanan KRL pengumpan & 6 KA Tambahan jarak jauh untuk mengantisipasi realisasi Oktober yang menembus 47,10 juta penumpang.",
    recipient: "Direktorat Operasi & Pusdalopka KAI (pusdalopka@kai.id)",
    actor: "Emmir Fahrezi (Analis Utama)",
  },
  {
    id: "LOG-102",
    timestamp: "2026-10-28 11:05 WIB",
    ruleId: "RULE-03",
    alertName: "Konsentrasi Beban Moda Komuter (Mode Share Threshold)",
    logType: "ACTION",
    actionTaken: "Melakukan rekayasa alur penumpang transit di Stasiun Manggarai dan menambah petugas layanan peron pada jam sibuk pagi (06.00-08.30).",
    recipient: "KAI Commuter / KCI & Divisi Prasarana (ops@krl.co.id)",
    actor: "Budi Santoso (Koordinator Lapangan)",
  },
  {
    id: "LOG-101",
    timestamp: "2026-10-15 14:20 WIB",
    ruleId: "RULE-02",
    alertName: "Anomali Penurunan Volume Bulanan (MoM Drop Alert)",
    logType: "EXCEPTION",
    actionTaken: "Menetapkan status Exception (Pengecualian Aturan) pada penurunan bulan Februari (-6,52%).",
    exceptionReason: "Penurunan bukan disebabkan kendala operasional, melainkan jumlah hari kalender Februari hanya 28 hari (rata-rata harian tetap stabil di 1,40 juta penumpang/hari).",
    recipient: "Divisi Niaga & Pemasaran Penumpang (niaga@kai.id)",
    actor: "Emmir Fahrezi (Analis Utama)",
  },
];

export function AlertRulesSection() {
  const [rules, setRules] = useState<AlertRuleItem[]>(INITIAL_RULES);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_LOGS);
  const [logFilter, setLogFilter] = useState<"ALL" | "ACTION" | "EXCEPTION">("ALL");

  // Modal state for recording Action / Exception (Mandatory logging)
  const [selectedRule, setSelectedRule] = useState<AlertRuleItem | null>(null);
  const [modalMode, setModalMode] = useState<"ACTION" | "EXCEPTION">("ACTION");
  const [actionNote, setActionNote] = useState("");
  const [exceptionReason, setExceptionReason] = useState("");
  const [actorName, setActorName] = useState("Emmir Fahrezi (Analis Operasi)");
  const [customRecipient, setCustomRecipient] = useState("");
  const [formError, setFormError] = useState("");

  // State for adding a new Alert Rule
  const [showAddRule, setShowAddRule] = useState(false);
  const [newAlertName, setNewAlertName] = useState("");
  const [newCondition, setNewCondition] = useState("");
  const [newAction, setNewAction] = useState("");
  const [newRecipient, setNewRecipient] = useState("");
  const [newExceptionRule, setNewExceptionRule] = useState("");
  const [newSeverity, setNewSeverity] = useState<AlertSeverity>("warning");
  const [addRuleError, setAddRuleError] = useState("");

  const formatNow = () => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const hh = String(now.getHours()).padStart(2, "0");
    const min = String(now.getMinutes()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd} ${hh}:${min} WIB`;
  };

  const openActionModal = (rule: AlertRuleItem, mode: "ACTION" | "EXCEPTION") => {
    setSelectedRule(rule);
    setModalMode(mode);
    setActionNote(mode === "ACTION" ? rule.action : "");
    setExceptionReason("");
    setCustomRecipient(rule.recipient);
    setFormError("");
  };

  const handleSaveActionOrException = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRule) return;

    if (!actorName.trim()) {
      setFormError("Nama petugas/pelapor wajib diisi untuk pencatatan audit.");
      return;
    }

    if (!customRecipient.trim()) {
      setFormError("Recipient (penerima notifikasi) wajib diisi.");
      return;
    }

    if (modalMode === "ACTION" && actionNote.trim().length < 10) {
      setFormError("Setiap tindakan wajib dicatat secara jelas (minimal 10 karakter).");
      return;
    }

    if (modalMode === "EXCEPTION" && exceptionReason.trim().length < 10) {
      setFormError("Alasan Exception & tindakan pengecualian wajib dicatat secara lengkap (minimal 10 karakter).");
      return;
    }

    const timestamp = formatNow();
    const newLog: AuditLogEntry = {
      id: `LOG-${104 + auditLogs.length}`,
      timestamp,
      ruleId: selectedRule.id,
      alertName: selectedRule.alertName,
      logType: modalMode,
      actionTaken:
        modalMode === "ACTION"
          ? actionNote.trim()
          : `Exception ditetapkan pada ${selectedRule.id}: ${actionNote.trim() || "Pengecualian aturan disetujui dengan pengawasan khusus."}`,
      exceptionReason: modalMode === "EXCEPTION" ? exceptionReason.trim() : undefined,
      recipient: customRecipient.trim(),
      actor: actorName.trim(),
    };

    // Update rule status
    setRules((prev) =>
      prev.map((r) =>
        r.id === selectedRule.id
          ? {
              ...r,
              status: modalMode === "ACTION" ? "action_taken" : "exception_active",
              lastUpdated: timestamp,
            }
          : r
      )
    );

    // Prepend to audit log
    setAuditLogs((prev) => [newLog, ...prev]);
    setSelectedRule(null);
  };

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !newAlertName.trim() ||
      !newCondition.trim() ||
      !newAction.trim() ||
      !newRecipient.trim() ||
      !newExceptionRule.trim()
    ) {
      setAddRuleError("Seluruh kolom (Alert, Kondisi, Action, Recipient, dan Aturan Exception) wajib diisi.");
      return;
    }

    const timestamp = formatNow();
    const newId = `RULE-0${rules.length + 1}`;
    const createdRule: AlertRuleItem = {
      id: newId,
      alertName: newAlertName.trim(),
      metricScope: "Kustom / Monitoring",
      condition: newCondition.trim(),
      currentValue: "Aktif Dipantau",
      action: newAction.trim(),
      recipient: newRecipient.trim(),
      severity: newSeverity,
      status: "triggered",
      exceptionRule: newExceptionRule.trim(),
      lastUpdated: timestamp,
    };

    const creationLog: AuditLogEntry = {
      id: `LOG-${104 + auditLogs.length}`,
      timestamp,
      ruleId: newId,
      alertName: createdRule.alertName,
      logType: "RULE_CREATED",
      actionTaken: `Membuat Rule Alert baru [${newId}] dengan Action: "${createdRule.action}"`,
      exceptionReason: `Ketentuan Exception: ${createdRule.exceptionRule}`,
      recipient: createdRule.recipient,
      actor: actorName,
    };

    setRules((prev) => [createdRule, ...prev]);
    setAuditLogs((prev) => [creationLog, ...prev]);
    setNewAlertName("");
    setNewCondition("");
    setNewAction("");
    setNewRecipient("");
    setNewExceptionRule("");
    setAddRuleError("");
    setShowAddRule(false);
  };

  const filteredLogs = auditLogs.filter((l) => {
    if (logFilter === "ALL") return true;
    return l.logType === logFilter;
  });

  const triggeredCount = rules.filter((r) => r.status === "triggered").length;
  const exceptionCount = rules.filter((r) => r.status === "exception_active").length;

  return (
    <section id="alert-center-section" className="space-y-5">
      {/* Section Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#0e261f] text-[#5fe0b0]">
              <Bell className="h-3.5 w-3.5" />
            </div>
            <h2 className="text-base font-bold tracking-tight text-slate-900">
              Pusat Rule Alert, Action, Recipient & Pencatatan Exception
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Sistem pemantauan berbasis aturan (*Rule-Based Alerting*). Setiap eksekusi tindakan (*Action*) maupun pengecualian (*Exception*) wajib dicatat ke dalam *Audit Log*.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddRule(!showAddRule)}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-xl bg-[#0e261f] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#173e31]"
        >
          <Plus className="h-3.5 w-3.5 text-[#5fe0b0]" />
          <span>{showAddRule ? "Tutup Form Rule" : "Tambah Rule Alert Baru"}</span>
        </button>
      </div>

      {/* Summary Status Pills */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Total Rule Alert</span>
            <Bell className="h-4 w-4 text-[#145d47]" />
          </div>
          <div className="mt-1 text-xl font-black text-slate-900">{rules.length} Rule</div>
          <div className="mt-0.5 text-[11px] font-medium text-[#145d47]">Aktif memantau metrik KAI</div>
        </div>

        <div className="rounded-2xl border border-rose-200/80 bg-rose-50/40 p-3.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs text-rose-700 font-medium">
            <span>Alert Terpicu</span>
            <ShieldAlert className="h-4 w-4 text-rose-600" />
          </div>
          <div className="mt-1 text-xl font-black text-rose-700">{triggeredCount} Alert</div>
          <div className="mt-0.5 text-[11px] text-rose-600">Menunggu eksekusi / catatan</div>
        </div>

        <div className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-3.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs text-amber-800 font-medium">
            <span>Status Exception</span>
            <AlertTriangle className="h-4 w-4 text-amber-600" />
          </div>
          <div className="mt-1 text-xl font-black text-amber-800">{exceptionCount} Exception</div>
          <div className="mt-0.5 text-[11px] text-amber-700">Pengecualian tercatat resmi</div>
        </div>

        <div className="rounded-2xl border border-[#cbe8db] bg-[#e6f4ee]/60 p-3.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs text-[#173e30] font-medium">
            <span>Log Tindakan & Exception</span>
            <History className="h-4 w-4 text-[#145d47]" />
          </div>
          <div className="mt-1 text-xl font-black text-[#142820]">{auditLogs.length} Catatan</div>
          <div className="mt-0.5 text-[11px] text-[#145d47]">100% tindakan terekam</div>
        </div>
      </div>

      {/* Form Tambah Rule Baru */}
      {showAddRule && (
        <Card className="border-2 border-[#145d47]/30 bg-[#f8faf9]">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-sm font-bold text-[#0e261f]">
                  Buat Rule Alert Baru (Alert, Action, Recipient & Ketentuan Exception)
                </CardTitle>
                <CardDescription className="text-xs">
                  Tambahkan aturan peringatan otomatis beserta tindakan standar (SOP), penerima notifikasi, dan syarat exception.
                </CardDescription>
              </div>
              <button
                type="button"
                onClick={() => setShowAddRule(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-200/60 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateRule} className="space-y-3 text-xs">
              {addRuleError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-rose-700 font-medium">
                  {addRuleError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    1. Nama Alert *
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Lonjakan Penumpang Whoosh"
                    value={newAlertName}
                    onChange={(e) => setNewAlertName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none focus:border-[#145d47]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    2. Kondisi / Rule Ambang Batas *
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Volume > 6,0 Juta / Tahun"
                    value={newCondition}
                    onChange={(e) => setNewCondition(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none focus:border-[#145d47]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    3. Tingkat Prioritas *
                  </label>
                  <select
                    value={newSeverity}
                    onChange={(e) => setNewSeverity(e.target.value as AlertSeverity)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none focus:border-[#145d47]"
                  >
                    <option value="critical">Kritis (Critical)</option>
                    <option value="warning">Peringatan (Warning)</option>
                    <option value="info">Informasi (Info)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    4. Action (Tindakan Wajib Saat Terpicu) *
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Tambah jadwal perjalanan feeder & kereta cepat"
                    value={newAction}
                    onChange={(e) => setNewAction(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none focus:border-[#145d47]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    5. Recipient (Penerima Alert / PIC) *
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Divisi Operasi KCIC & KAI (ops@kcic.co.id)"
                    value={newRecipient}
                    onChange={(e) => setNewRecipient(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none focus:border-[#145d47]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  6. Ketentuan Exception (Syarat Pengecualian & Pencatatan) *
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Exception diizinkan saat libur panjang nasional dengan wajib mencatat nomor SK Operasi"
                  value={newExceptionRule}
                  onChange={(e) => setNewExceptionRule(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none focus:border-[#145d47]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddRule(false)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#145d47] px-4 py-2 font-bold text-white hover:bg-[#0e261f]"
                >
                  Simpan Rule & Catat ke Log
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Daftar Rule Alert (Alert, Action, Recipient, Exception) */}
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Daftar Rule Alert Aktif (Alert · Action · Recipient · Exception)</CardTitle>
              <CardDescription>
                Klik tombol <strong>Catat Tindakan</strong> atau <strong>Ajukan Exception</strong> pada salah satu baris aturan untuk merekam tindakan ke buku log audit.
              </CardDescription>
            </div>
            <span className="inline-flex items-center gap-1 self-start rounded-full bg-[#e8f5ef] px-3 py-1 text-[11px] font-bold text-[#145d47]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Wajib Catat Setiap Tindakan
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {rules.map((rule) => {
              const isCritical = rule.severity === "critical";
              const isWarning = rule.severity === "warning";

              return (
                <div
                  key={rule.id}
                  className="rounded-2xl border border-slate-200/90 bg-[#fcfdfd] p-4 transition-all hover:border-[#145d47]/40 hover:shadow-xs"
                >
                  {/* Top Bar: ID, Alert Name, Severity & Status */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-[#0e261f] px-2 py-0.5 font-mono text-[11px] font-bold text-[#5fe0b0]">
                        {rule.id}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        {rule.alertName}
                      </h4>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                          isCritical
                            ? "bg-rose-100 text-rose-800 border border-rose-200"
                            : isWarning
                            ? "bg-amber-100 text-amber-800 border border-amber-200"
                            : "bg-[#e8f5ef] text-[#145d47] border border-[#cbe8db]"
                        }`}
                      >
                        {isCritical ? "Kritis" : isWarning ? "Peringatan" : "Info"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {rule.status === "triggered" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-[11px] font-bold text-rose-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-rose-600 animate-ping" />
                          Alert Terpicu — Perlu Tindakan
                        </span>
                      )}
                      {rule.status === "action_taken" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f5ef] border border-[#cbe8db] px-2.5 py-0.5 text-[11px] font-bold text-[#145d47]">
                          <CheckCircle2 className="h-3 w-3" />
                          Tindakan Telah Dicatat
                        </span>
                      )}
                      {rule.status === "exception_active" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                          <AlertTriangle className="h-3 w-3 text-amber-600" />
                          Exception Berlaku (Tercatat)
                        </span>
                      )}
                      {rule.status === "normal" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                          <CheckCircle2 className="h-3 w-3 text-[#145d47]" />
                          Terpantau Aman (Siaga)
                        </span>
                      )}
                    </div>
                  </div>

                  {/* 4-Column Detail Grid: ALERT | ACTION | RECIPIENT | EXCEPTION */}
                  <div className="mt-3 grid grid-cols-1 gap-3 text-xs md:grid-cols-2 lg:grid-cols-4">
                    {/* 1. ALERT CONDITION */}
                    <div className="rounded-xl bg-slate-50/80 p-3 border border-slate-100">
                      <div className="flex items-center gap-1.5 font-bold text-slate-800">
                        <AlertCircle className="h-3.5 w-3.5 text-rose-600 shrink-0" />
                        <span>1. Rule Alert (Kondisi)</span>
                      </div>
                      <p className="mt-1 font-semibold text-slate-900">{rule.condition}</p>
                      <p className="mt-1 text-[11px] text-slate-500">
                        Status Data: <strong className="text-slate-700">{rule.currentValue}</strong>
                      </p>
                    </div>

                    {/* 2. ACTION */}
                    <div className="rounded-xl bg-slate-50/80 p-3 border border-slate-100">
                      <div className="flex items-center gap-1.5 font-bold text-slate-800">
                        <Zap className="h-3.5 w-3.5 text-[#145d47] shrink-0" />
                        <span>2. Action (Tindakan)</span>
                      </div>
                      <p className="mt-1 text-slate-600 leading-relaxed">{rule.action}</p>
                    </div>

                    {/* 3. RECIPIENT */}
                    <div className="rounded-xl bg-slate-50/80 p-3 border border-slate-100">
                      <div className="flex items-center gap-1.5 font-bold text-slate-800">
                        <UserCheck className="h-3.5 w-3.5 text-[#145d47] shrink-0" />
                        <span>3. Recipient (Penerima)</span>
                      </div>
                      <p className="mt-1 font-semibold text-[#145d47]">{rule.recipient}</p>
                      <p className="mt-1 text-[11px] text-slate-400">
                        Notifikasi otomatis & tembusan log
                      </p>
                    </div>

                    {/* 4. EXCEPTION RULE */}
                    <div className="rounded-xl bg-amber-50/50 p-3 border border-amber-200/60">
                      <div className="flex items-center gap-1.5 font-bold text-amber-900">
                        <FileText className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                        <span>4. Ketentuan Exception</span>
                      </div>
                      <p className="mt-1 text-amber-900/80 leading-relaxed text-[11px]">
                        {rule.exceptionRule}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Action Bar */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px] text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Pembaruan terakhir: {rule.lastUpdated}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openActionModal(rule, "ACTION")}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#145d47] px-3 py-1.5 text-xs font-bold text-white shadow-2xs transition-all hover:bg-[#0e261f]"
                      >
                        <Send className="h-3 w-3" />
                        <span>Eksekusi & Catat Tindakan</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => openActionModal(rule, "EXCEPTION")}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 transition-all hover:bg-amber-100"
                      >
                        <AlertTriangle className="h-3 w-3 text-amber-700" />
                        <span>Ajukan & Catat Exception</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Modal / Panel Pencatatan Wajib (Muncul saat tombol diklik) */}
      {selectedRule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                    modalMode === "ACTION"
                      ? "bg-[#e8f5ef] text-[#145d47]"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {modalMode === "ACTION"
                    ? "Pencatatan Tindakan Wajib (Action Log)"
                    : "Pencatatan Pengecualian (Exception Log)"}
                </span>
                <h3 className="mt-1 text-base font-bold text-slate-900">
                  {selectedRule.id}: {selectedRule.alertName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRule(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveActionOrException} className="mt-4 space-y-3.5 text-xs">
              {formError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 font-semibold text-rose-700">
                  ⚠️ {formError}
                </div>
              )}

              <div className="rounded-xl bg-slate-50 p-3 text-[11px] text-slate-600 border border-slate-200/70">
                <div>
                  <strong>Kondisi Alert:</strong> {selectedRule.condition} ({selectedRule.currentValue})
                </div>
                <div className="mt-1">
                  <strong>Ketentuan Exception:</strong> {selectedRule.exceptionRule}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Petugas Pencatat (PIC) *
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
                    Recipient (Penerima Laporan) *
                  </label>
                  <input
                    type="text"
                    value={customRecipient}
                    onChange={(e) => setCustomRecipient(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 outline-none focus:border-[#145d47]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {modalMode === "ACTION"
                    ? "Rincian Tindakan (Action) yang Dilakukan *"
                    : "Tindakan Pengawasan Selama Exception *"}
                </label>
                <textarea
                  rows={3}
                  value={actionNote}
                  onChange={(e) => setActionNote(e.target.value)}
                  placeholder="Tuliskan tindakan operasional yang dieksekusi..."
                  className="w-full rounded-xl border border-slate-200 p-3 text-slate-800 outline-none focus:border-[#145d47]"
                />
              </div>

              {modalMode === "EXCEPTION" && (
                <div>
                  <label className="block font-bold text-amber-900 mb-1">
                    Alasan & Bukti Exception (Wajib Dicatat) *
                  </label>
                  <textarea
                    rows={3}
                    value={exceptionReason}
                    onChange={(e) => setExceptionReason(e.target.value)}
                    placeholder="Jelaskan alasan mengapa diberikan exception (misal: faktor kalender, libur nasional terjadwal, atau pemeliharaan darurat)..."
                    className="w-full rounded-xl border border-amber-300 bg-amber-50/30 p-3 text-slate-800 outline-none focus:border-amber-600"
                  />
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-[11px] text-slate-500">
                  *Tindakan akan langsung tercatat permanen di Audit Log.
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedRule(null)}
                    className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#0e261f] px-4 py-2 font-bold text-white hover:bg-[#145d47]"
                  >
                    Simpan & Catat Log
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Tabel Riwayat Pencatatan Tindakan & Exception (Audit Trail) */}
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-[#145d47]" />
                <CardTitle>Log Pencatatan Tindakan & Exception (Mandatory Audit Trail)</CardTitle>
              </div>
              <CardDescription>
                Setiap tindakan (*Action*) maupun pengecualian (*Exception*) yang diambil pada sistem tercatat lengkap dengan waktu, penerima (*Recipient*), dan petugas pelaksana.
              </CardDescription>
            </div>

            {/* Filter Log */}
            <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs self-start sm:self-auto">
              <Filter className="ml-2 h-3 w-3 text-slate-500" />
              {(
                [
                  { id: "ALL", label: "Semua Log" },
                  { id: "ACTION", label: "Tindakan (Action)" },
                  { id: "EXCEPTION", label: "Exception" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLogFilter(tab.id)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${
                    logFilter === tab.id
                      ? "bg-[#145d47] text-white shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs">
              <thead className="border-b border-slate-200 bg-[#f8faf9] text-[11px] font-bold uppercase tracking-wider text-slate-700">
                <tr>
                  <th className="px-4 py-3">Waktu & ID Log</th>
                  <th className="px-4 py-3">Rule Alert</th>
                  <th className="px-4 py-3">Kategori</th>
                  <th className="px-4 py-3">Catatan Tindakan & Alasan Exception</th>
                  <th className="px-4 py-3">Recipient (Penerima)</th>
                  <th className="px-4 py-3">Dicatat Oleh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="transition-colors hover:bg-[#f0f4f2]/50">
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="font-mono font-bold text-slate-900">{log.id}</div>
                      <div className="text-[11px] text-slate-400">{log.timestamp}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-block rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-700">
                        {log.ruleId}
                      </span>
                      <div className="mt-0.5 font-semibold text-slate-800">{log.alertName}</div>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {log.logType === "ACTION" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f5ef] border border-[#cbe8db] px-2.5 py-0.5 text-[10px] font-extrabold text-[#145d47]">
                          <Zap className="h-3 w-3" />
                          ACTION TERCATAT
                        </span>
                      )}
                      {log.logType === "EXCEPTION" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 border border-amber-300 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-900">
                          <AlertTriangle className="h-3 w-3 text-amber-700" />
                          EXCEPTION TERCATAT
                        </span>
                      )}
                      {log.logType === "RULE_CREATED" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 border border-slate-300 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-700">
                          <Plus className="h-3 w-3" />
                          RULE BARU
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 max-w-md">
                      <div className="text-slate-800 leading-relaxed">{log.actionTaken}</div>
                      {log.exceptionReason && (
                        <div className="mt-1.5 rounded-lg border border-amber-200 bg-amber-50/70 p-2 text-[11px] text-amber-900">
                          <strong>Catatan Exception:</strong> {log.exceptionReason}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[#145d47]">
                      {log.recipient}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap font-semibold text-slate-700">
                      {log.actor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

