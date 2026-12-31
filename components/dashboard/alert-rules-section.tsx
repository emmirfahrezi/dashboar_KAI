"use client";

import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Plus, X } from "lucide-react";

export type AlertSeverity = "critical" | "warning" | "info";
export type AlertStatus =
  | "triggered"
  | "action_taken"
  | "exception_active"
  | "normal";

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
    alertName: "Lonjakan Kapasitas Puncak Bulanan",
    metricScope: "Volume Bulanan (2026)",
    condition: "Penumpang Bulanan > 47,00 Juta",
    currentValue: "Juli: 48,90 Jt & Okt: 47,10 Jt",
    action:
      "Operasikan KA Tambahan (Fakultatif), tambah frekuensi KRL jam sibuk & siagakan personel peron stasiun utama.",
    recipient: "Direktorat Operasi & Pusdalopka KAI (pusdalopka@kai.id)",
    severity: "critical",
    status: "triggered",
    exceptionRule:
      "Exception berlaku apabila lonjakan terjadi pada masa Angkutan Lebaran / Libur Sekolah yang telah memiliki SK Posko Terpadu.",
    lastUpdated: "2026-10-31 08:30 WIB",
  },
  {
    id: "RULE-02",
    alertName: "Anomali Penurunan Volume Bulanan (MoM)",
    metricScope: "Pertumbuhan MoM (2026)",
    condition: "Penurunan MoM < -5,0% dibanding bulan sebelumnya",
    currentValue: "Februari: -6,52% (39,40 Jt vs Jan 42,15 Jt)",
    action:
      "Audit okupansi lintas cabang, evaluasi ketepatan waktu (OTP), dan sesuaikan tarif promo komuter/antarkota.",
    recipient: "Divisi Niaga & Pemasaran Penumpang (niaga@kai.id)",
    severity: "warning",
    status: "exception_active",
    exceptionRule:
      "Exception otomatis dicatat jika bulan berjalan memiliki jumlah hari kalender <= 28/29 hari (Faktor Kalender Februari).",
    lastUpdated: "2026-10-15 14:15 WIB",
  },
  {
    id: "RULE-03",
    alertName: "Konsentrasi Beban Moda Komuter",
    metricScope: "Komposisi Antarmoda",
    condition: "Pangsa KRL Jabodetabek > 60,0% dari Total Nasional",
    currentValue: "65,03% (328,15 Jt dari 504,64 Jt)",
    action:
      "Prioritaskan peremajaan rangkaian KRL, optimalkan headway 3–5 menit & integrasi feeder stasiun transit (Manggarai/Sudirman).",
    recipient: "KAI Commuter / KCI & Divisi Prasarana (ops@krl.co.id)",
    severity: "warning",
    status: "action_taken",
    exceptionRule:
      "Exception diberikan selama tahap pengiriman rangkaian KRL baru dan sinkronisasi sinyal stasiun pusat.",
    lastUpdated: "2026-10-28 11:00 WIB",
  },
  {
    id: "RULE-04",
    alertName: "Pencapaian Pertumbuhan Tahunan (YoY Surge)",
    metricScope: "Pertumbuhan YoY (2026)",
    condition: "Pertumbuhan Tahunan YoY > +10,0%",
    currentValue: "+10,43% (Proyeksi 521,80 Jt vs 472,50 Jt)",
    action:
      "Jadwalkan pemeliharaan berkala sarana di Balai Yasa lebih awal untuk mengantisipasi beban puncak akhir tahun.",
    recipient: "Direktorat Sarana & Perawatan Rel (sarana@kai.id)",
    severity: "info",
    status: "triggered",
    exceptionRule:
      "Wajib catat jadwal pengecualian (maintenance window) agar tidak mengganggu jadwal kereta reguler.",
    lastUpdated: "2026-10-30 16:45 WIB",
  },
  {
    id: "RULE-05",
    alertName: "Target Volume Tidak Tercapai (Shortfall Alert)",
    metricScope: "Capaian Target Bulanan / YTD",
    condition: "Realisasi < 90% Target (Warning) atau < 85% (Critical)",
    currentValue: "Aman — Capaian Okt 104,7% vs Target 45,0 Jt",
    action:
      "Audit okupansi rute cabang, evaluasi OTP, rilis promo tarif off-peak & efisiensi formasi rangkaian (right-sizing).",
    recipient: "Divisi Niaga & Direktorat Operasi (eskalasi Direksi)",
    severity: "critical",
    status: "normal",
    exceptionRule:
      "Exception berlaku bila kekurangan target disebabkan faktor kalender (Februari 28 hari), force majeure, atau revitalisasi stasiun.",
    lastUpdated: "2026-10-31 08:30 WIB",
  },
];

const INITIAL_LOGS: AuditLogEntry[] = [
  {
    id: "LOG-103",
    timestamp: "2026-10-31 09:12 WIB",
    ruleId: "RULE-01",
    alertName: "Lonjakan Kapasitas Puncak Bulanan",
    logType: "ACTION",
    actionTaken:
      "Mengaktifkan penambahan 14 perjalanan KRL pengumpan & 6 KA Tambahan jarak jauh untuk mengantisipasi realisasi Oktober yang menembus 47,10 juta penumpang.",
    recipient: "Direktorat Operasi & Pusdalopka KAI (pusdalopka@kai.id)",
    actor: "Emmir Fahrezi (Analis Utama)",
  },
  {
    id: "LOG-102",
    timestamp: "2026-10-28 11:05 WIB",
    ruleId: "RULE-03",
    alertName: "Konsentrasi Beban Moda Komuter",
    logType: "ACTION",
    actionTaken:
      "Melakukan rekayasa alur penumpang transit di Stasiun Manggarai dan menambah petugas layanan peron pada jam sibuk pagi (06.00–08.30).",
    recipient: "KAI Commuter / KCI & Divisi Prasarana (ops@krl.co.id)",
    actor: "Budi Santoso (Koordinator Lapangan)",
  },
  {
    id: "LOG-101",
    timestamp: "2026-10-15 14:20 WIB",
    ruleId: "RULE-02",
    alertName: "Anomali Penurunan Volume Bulanan (MoM)",
    logType: "EXCEPTION",
    actionTaken:
      "Menetapkan status Exception (Pengecualian Aturan) pada penurunan bulan Februari (-6,52%).",
    exceptionReason:
      "Penurunan bukan disebabkan kendala operasional, melainkan jumlah hari kalender Februari hanya 28 hari (rata-rata harian tetap stabil di 1,40 juta penumpang/hari).",
    recipient: "Divisi Niaga & Pemasaran Penumpang (niaga@kai.id)",
    actor: "Emmir Fahrezi (Analis Utama)",
  },
];

export function AlertRulesSection() {
  const [rules, setRules] = useState<AlertRuleItem[]>(INITIAL_RULES);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_LOGS);
  const [logFilter, setLogFilter] = useState<"ALL" | "ACTION" | "EXCEPTION">(
    "ALL"
  );

  // Modal state for recording Action / Exception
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

  const openActionModal = (
    rule: AlertRuleItem,
    mode: "ACTION" | "EXCEPTION"
  ) => {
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
      setFormError(
        "Setiap tindakan wajib dicatat secara jelas (minimal 10 karakter)."
      );
      return;
    }

    if (modalMode === "EXCEPTION" && exceptionReason.trim().length < 10) {
      setFormError(
        "Alasan Exception & tindakan pengecualian wajib dicatat secara lengkap (minimal 10 karakter)."
      );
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
          : `Exception ditetapkan pada ${selectedRule.id}: ${
              actionNote.trim() ||
              "Pengecualian aturan disetujui dengan pengawasan khusus."
            }`,
      exceptionReason:
        modalMode === "EXCEPTION" ? exceptionReason.trim() : undefined,
      recipient: customRecipient.trim(),
      actor: actorName.trim(),
    };

    setRules((prev) =>
      prev.map((r) =>
        r.id === selectedRule.id
          ? {
              ...r,
              status:
                modalMode === "ACTION" ? "action_taken" : "exception_active",
              lastUpdated: timestamp,
            }
          : r
      )
    );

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
      setAddRuleError(
        "Seluruh kolom (Alert, Kondisi, Action, Recipient, dan Ketentuan Exception) wajib diisi."
      );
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
  const exceptionCount = rules.filter(
    (r) => r.status === "exception_active"
  ).length;

  const renderStatusIndicator = (status: AlertStatus) => {
    if (status === "triggered") {
      return (
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#dc2626]">
          <span className="h-2 w-2 rounded-full bg-[#dc2626]" />
          Terpicu — Perlu Catatan
        </span>
      );
    }
    if (status === "action_taken") {
      return (
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#15803d]">
          <span className="h-2 w-2 rounded-full bg-[#15803d]" />
          Tindakan Tercatat
        </span>
      );
    }
    if (status === "exception_active") {
      return (
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#b45309]">
          <span className="h-2 w-2 rounded-full bg-[#d97706]" />
          Exception Tercatat
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 font-semibold text-[#4b5563]">
        <span className="h-2 w-2 rounded-full bg-[#9ca3af]" />
        Siaga (Aman)
      </span>
    );
  };

  return (
    <section id="alert-center-section" className="space-y-5">
      {/* Main Rule Alert Table Card — Clean Executive Tabular Layout */}
      <Card>
        <CardHeader className="mb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-[15px] font-bold text-[#111827]">
                Rule Alert, Action, Recipient &amp; Pencatatan Exception
              </CardTitle>
              <CardDescription className="text-xs text-[#6b7280] mt-0.5">
                {rules.length} aturan aktif · {triggeredCount} terpicu ·{" "}
                {exceptionCount} exception berlaku · {auditLogs.length} catatan di Audit Log. Setiap tindakan wajib dicatat.
              </CardDescription>
            </div>

            <button
              type="button"
              onClick={() => setShowAddRule(!showAddRule)}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg bg-[#2d2a70] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1f1d54]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{showAddRule ? "Tutup Form" : "Tambah Rule Alert"}</span>
            </button>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          {/* Form Tambah Rule Baru */}
          {showAddRule && (
            <div className="rounded-lg border border-[#d8dce8] bg-[#f8f9fc] p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2d2a70]">
                  Buat Rule Alert Baru (Alert · Action · Recipient · Exception)
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAddRule(false)}
                  className="rounded p-1 text-[#9ca3af] hover:text-[#111827]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleCreateRule} className="space-y-3 text-xs">
                {addRuleError && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700 font-medium">
                    {addRuleError}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block font-semibold text-[#374151] mb-1">
                      Nama Alert *
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Lonjakan Penumpang Whoosh"
                      value={newAlertName}
                      onChange={(e) => setNewAlertName(e.target.value)}
                      className="w-full rounded-lg border border-[#d8dce8] bg-white px-3 py-2 text-[#111827] outline-none focus:border-[#2d2a70]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#374151] mb-1">
                      Kondisi / Ambang Batas *
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Volume > 6,0 Juta / Tahun"
                      value={newCondition}
                      onChange={(e) => setNewCondition(e.target.value)}
                      className="w-full rounded-lg border border-[#d8dce8] bg-white px-3 py-2 text-[#111827] outline-none focus:border-[#2d2a70]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#374151] mb-1">
                      Prioritas *
                    </label>
                    <select
                      value={newSeverity}
                      onChange={(e) =>
                        setNewSeverity(e.target.value as AlertSeverity)
                      }
                      className="w-full rounded-lg border border-[#d8dce8] bg-white px-3 py-2 text-[#111827] outline-none focus:border-[#2d2a70]"
                    >
                      <option value="critical">Kritis (Critical)</option>
                      <option value="warning">Peringatan (Warning)</option>
                      <option value="info">Informasi (Info)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block font-semibold text-[#374151] mb-1">
                      Action (Tindakan SOP) *
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Tambah jadwal perjalanan feeder & kereta cepat"
                      value={newAction}
                      onChange={(e) => setNewAction(e.target.value)}
                      className="w-full rounded-lg border border-[#d8dce8] bg-white px-3 py-2 text-[#111827] outline-none focus:border-[#2d2a70]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#374151] mb-1">
                      Recipient (Penerima / PIC) *
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Divisi Operasi KCIC & KAI (ops@kcic.co.id)"
                      value={newRecipient}
                      onChange={(e) => setNewRecipient(e.target.value)}
                      className="w-full rounded-lg border border-[#d8dce8] bg-white px-3 py-2 text-[#111827] outline-none focus:border-[#2d2a70]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#374151] mb-1">
                    Ketentuan Exception *
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Exception diizinkan saat libur nasional dengan pencatatan nomor SK Operasi"
                    value={newExceptionRule}
                    onChange={(e) => setNewExceptionRule(e.target.value)}
                    className="w-full rounded-lg border border-[#d8dce8] bg-white px-3 py-2 text-[#111827] outline-none focus:border-[#2d2a70]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAddRule(false)}
                    className="rounded-lg border border-[#d8dce8] bg-white px-3.5 py-1.5 font-semibold text-[#4b5563] hover:bg-[#f4f5f9]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#2d2a70] px-4 py-1.5 font-semibold text-white hover:bg-[#1f1d54]"
                  >
                    Simpan Rule &amp; Catat Log
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Structured 4-Column Executive Table for Alert Rules */}
          <div className="overflow-x-auto rounded-lg border border-[#eceef4]">
            <table className="w-full min-w-[820px] border-collapse text-left text-xs">
              <thead className="border-b border-[#eceef4] bg-[#f8f9fc] text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">
                <tr>
                  <th className="px-4 py-3">Rule &amp; Kondisi Alert</th>
                  <th className="px-4 py-3">Action (SOP)</th>
                  <th className="px-4 py-3">Recipient (PIC)</th>
                  <th className="px-4 py-3">Status &amp; Ketentuan Exception</th>
                  <th className="px-4 py-3 text-right">Pencatatan Wajib</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eceef4] bg-white">
                {rules.map((rule) => (
                  <tr
                    key={rule.id}
                    className="align-top transition-colors hover:bg-[#f8f9fc]"
                  >
                    <td className="px-4 py-3.5 max-w-[230px]">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-[#2d2a70]">
                          {rule.id}
                        </span>
                        <span className="text-[10px] text-[#9ca3af]">
                          {rule.severity === "critical"
                            ? "Kritis"
                            : rule.severity === "warning"
                            ? "Peringatan"
                            : "Info"}
                        </span>
                      </div>
                      <div className="mt-0.5 font-semibold text-[#111827] leading-snug">
                        {rule.alertName}
                      </div>
                      <div className="mt-1 text-[11px] text-[#4b5563]">
                        {rule.condition}
                      </div>
                      <div className="mt-0.5 text-[10px] font-mono text-[#6b7280]">
                        Data: {rule.currentValue}
                      </div>
                    </td>

                    <td className="px-4 py-3.5 max-w-[240px] text-[11px] text-[#4b5563] leading-relaxed">
                      {rule.action}
                    </td>

                    <td className="px-4 py-3.5 max-w-[180px]">
                      <div className="text-[11px] font-semibold text-[#2d2a70] leading-snug">
                        {rule.recipient}
                      </div>
                      <div className="mt-1 text-[10px] text-[#9ca3af]">
                        Update: {rule.lastUpdated}
                      </div>
                    </td>

                    <td className="px-4 py-3.5 max-w-[220px]">
                      <div className="text-[11px]">
                        {renderStatusIndicator(rule.status)}
                      </div>
                      <p className="mt-1.5 text-[10px] text-[#6b7280] leading-relaxed">
                        <strong className="text-[#4b5563]">Exception:</strong>{" "}
                        {rule.exceptionRule}
                      </p>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap text-right">
                      <div className="flex flex-col items-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openActionModal(rule, "ACTION")}
                          className="rounded-md bg-[#2d2a70] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#1f1d54] transition-colors"
                        >
                          Catat Tindakan
                        </button>
                        <button
                          type="button"
                          onClick={() => openActionModal(rule, "EXCEPTION")}
                          className="rounded-md border border-[#d8dce8] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#4b5563] hover:border-[#f16623] hover:text-[#d9531e] transition-colors"
                        >
                          Catat Exception
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Mandatory Audit Trail Table */}
      <Card>
        <CardHeader className="mb-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-[15px] font-bold text-[#111827]">
                Log Pencatatan Tindakan &amp; Exception (Mandatory Audit Trail)
              </CardTitle>
              <CardDescription className="text-xs text-[#6b7280] mt-0.5">
                Rekaman kronologis seluruh eksekusi tindakan dan pengecualian lengkap dengan Recipient dan petugas pelaksana.
              </CardDescription>
            </div>

            <div className="inline-flex rounded-lg border border-[#e2e6f0] bg-[#f4f5f9] p-0.5 text-xs self-start sm:self-auto">
              {(
                [
                  { id: "ALL", label: "Semua Log" },
                  { id: "ACTION", label: "Tindakan" },
                  { id: "EXCEPTION", label: "Exception" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLogFilter(tab.id)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    logFilter === tab.id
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

        <CardContent>
          <div className="overflow-x-auto rounded-lg border border-[#eceef4]">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs">
              <thead className="border-b border-[#eceef4] bg-[#f8f9fc] text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">
                <tr>
                  <th className="px-4 py-3">Waktu &amp; ID</th>
                  <th className="px-4 py-3">Rule Alert</th>
                  <th className="px-4 py-3">Kategori</th>
                  <th className="px-4 py-3">Catatan Tindakan &amp; Alasan Exception</th>
                  <th className="px-4 py-3">Recipient</th>
                  <th className="px-4 py-3">Petugas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eceef4] bg-white">
                {filteredLogs.map((log) => (
                  <tr
                    key={log.id}
                    className="align-top transition-colors hover:bg-[#f8f9fc]"
                  >
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="font-mono font-semibold text-[#111827]">
                        {log.id}
                      </div>
                      <div className="text-[10px] text-[#9ca3af]">
                        {log.timestamp}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-mono text-[10px] font-bold text-[#2d2a70]">
                        {log.ruleId}
                      </div>
                      <div className="mt-0.5 font-semibold text-[#111827]">
                        {log.alertName}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {log.logType === "ACTION" && (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#15803d]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#15803d]" />
                          Action
                        </span>
                      )}
                      {log.logType === "EXCEPTION" && (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#b45309]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#d97706]" />
                          Exception
                        </span>
                      )}
                      {log.logType === "RULE_CREATED" && (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#2d2a70]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#2d2a70]" />
                          Rule Baru
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 max-w-md">
                      <div className="text-[#374151] leading-relaxed">
                        {log.actionTaken}
                      </div>
                      {log.exceptionReason && (
                        <div className="mt-1.5 rounded-md bg-[#f8f9fc] px-2.5 py-1.5 text-[11px] text-[#4b5563]">
                          <strong className="text-[#111827]">
                            Alasan Exception:
                          </strong>{" "}
                          {log.exceptionReason}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-[11px] font-medium text-[#2d2a70]">
                      {log.recipient}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap font-semibold text-[#374151]">
                      {log.actor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Modal Pencatatan Wajib */}
      {selectedRule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-xl border border-[#e2e6f0] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-[#eceef4] pb-3">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">
                  {modalMode === "ACTION"
                    ? "Pencatatan Tindakan Wajib (Action Log)"
                    : "Pencatatan Pengecualian (Exception Log)"}
                </div>
                <h3 className="mt-1 text-base font-bold text-[#111827]">
                  {selectedRule.id}: {selectedRule.alertName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRule(null)}
                className="rounded-lg p-1 text-[#9ca3af] hover:bg-[#f4f5f9] hover:text-[#111827]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleSaveActionOrException}
              className="mt-4 space-y-3.5 text-xs"
            >
              {formError && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 font-semibold text-red-700">
                  {formError}
                </div>
              )}

              <div className="rounded-lg bg-[#f8f9fc] p-3 text-[11px] text-[#4b5563] border border-[#eceef4]">
                <div>
                  <strong>Kondisi Alert:</strong> {selectedRule.condition} (
                  {selectedRule.currentValue})
                </div>
                <div className="mt-1">
                  <strong>Ketentuan Exception:</strong>{" "}
                  {selectedRule.exceptionRule}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block font-semibold text-[#374151] mb-1">
                    Petugas Pencatat (PIC) *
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
                    Recipient (Penerima Laporan) *
                  </label>
                  <input
                    type="text"
                    value={customRecipient}
                    onChange={(e) => setCustomRecipient(e.target.value)}
                    className="w-full rounded-lg border border-[#d8dce8] px-3 py-2 text-[#111827] outline-none focus:border-[#2d2a70]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#374151] mb-1">
                  {modalMode === "ACTION"
                    ? "Rincian Tindakan (Action) yang Dilakukan *"
                    : "Tindakan Pengawasan Selama Exception *"}
                </label>
                <textarea
                  rows={3}
                  value={actionNote}
                  onChange={(e) => setActionNote(e.target.value)}
                  placeholder="Tuliskan tindakan operasional yang dieksekusi..."
                  className="w-full rounded-lg border border-[#d8dce8] p-3 text-[#111827] outline-none focus:border-[#2d2a70]"
                />
              </div>

              {modalMode === "EXCEPTION" && (
                <div>
                  <label className="block font-semibold text-[#b45309] mb-1">
                    Alasan &amp; Bukti Exception (Wajib Dicatat) *
                  </label>
                  <textarea
                    rows={3}
                    value={exceptionReason}
                    onChange={(e) => setExceptionReason(e.target.value)}
                    placeholder="Jelaskan alasan exception (misal: faktor kalender 28 hari, libur nasional terjadwal, atau force majeure)..."
                    className="w-full rounded-lg border border-[#f5c79e] bg-[#fffaf5] p-3 text-[#111827] outline-none focus:border-[#f16623]"
                  />
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-[#eceef4]">
                <span className="text-[11px] text-[#6b7280]">
                  Tindakan tercatat permanen di Audit Log.
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedRule(null)}
                    className="rounded-lg border border-[#d8dce8] px-4 py-2 font-semibold text-[#4b5563] hover:bg-[#f8f9fc]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#2d2a70] px-4 py-2 font-semibold text-white hover:bg-[#1f1d54]"
                  >
                    Simpan &amp; Catat Log
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
