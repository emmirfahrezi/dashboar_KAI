"use client";

import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { ExternalLink, RefreshCw } from "lucide-react";

interface BpsApiResponse {
  status: string;
  message: string;
  provider: string;
  dataOrigin: string;
  connectionType: string;
  totalTables: number;
  tables: Array<{
    id: number;
    title: string;
    updatedAt: string;
    size: string;
  }>;
  timestamp: string;
}

export function DataSourceSection() {
  const [bpsStatus, setBpsStatus] = useState<BpsApiResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchBpsStatus = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/bps-kai");
      if (res.ok) {
        const data = await res.json();
        setBpsStatus(data);
      }
    } catch (err) {
      console.error("Gagal memeriksa status BPS API:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    fetch("/api/bps-kai")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!ignore && data) {
          setBpsStatus(data);
        }
      })
      .catch((err) => {
        console.error("Gagal memeriksa status BPS API:", err);
      });

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section className="space-y-4">
      {/* Live WebAPI BPS Card */}
      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-[15px] font-bold tracking-tight text-[#111827]">
                Integrasi Server WebAPI BPS
              </h2>
              {bpsStatus?.status === "connected" && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#15803d]">
                  <span className="h-2 w-2 rounded-full bg-[#15803d]" />
                  Terhubung &amp; Terverifikasi
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-[#6b7280]">
              Dashboard terhubung resmi ke portal data{" "}
              <span className="font-semibold text-[#2d2a70]">
                webapi.bps.go.id
              </span>{" "}
              dengan data bersumber dari{" "}
              <span className="font-semibold text-[#111827]">
                PT Kereta Api Indonesia (Persero)
              </span>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={fetchBpsStatus}
            disabled={loading}
            className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-lg border border-[#d8dce8] bg-white px-3.5 py-2 text-xs font-semibold text-[#2d2a70] transition-colors hover:border-[#2d2a70] hover:bg-[#f8f9fc] disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
            />
            <span>{loading ? "Menghubungi..." : "Cek Ulang Server"}</span>
          </button>
        </div>

        {/* Clean Status Metadata Grid */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 border-t border-[#eceef4] pt-3.5 text-xs">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#9ca3af]">
              Keamanan Kredensial
            </div>
            <div className="mt-0.5 font-semibold text-[#111827]">
              Terproteksi di Server (.env)
            </div>
          </div>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#9ca3af]">
              Protokol Koneksi
            </div>
            <div className="mt-0.5 font-semibold text-[#111827]">
              Server-to-Server HTTPS
            </div>
          </div>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#9ca3af]">
              Tabel Statistik Resmi
            </div>
            <div className="mt-0.5 font-semibold text-[#2d2a70]">
              ID 1426 (PT Kereta Api Persero)
            </div>
          </div>
        </div>
      </Card>

      {/* Methodology, Scope & References */}
      <Card className="space-y-4 text-xs text-[#374151]">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div>
            <h3 className="font-bold text-[#111827]">
              Sumber Utama &amp; Legalitas Data
            </h3>
            <p className="mt-1.5 text-[#4b5563] leading-relaxed">
              Data bersumber resmi dari <strong>Badan Pusat Statistik (BPS)</strong>{" "}
              melalui WebAPI BPS dan tabel statistik jumlah penumpang yang disuplai
              langsung oleh <strong>PT Kereta Api Indonesia (Persero)</strong>.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#111827]">Definisi Operasional</h3>
            <p className="mt-1.5 text-[#4b5563] leading-relaxed">
              Penumpang didefinisikan sebagai jumlah perjalanan penumpang yang
              tercatat (<em>ritase tiket</em>), bukan jumlah individu unik. Satu
              orang yang bepergian berulang dihitung pada setiap perjalanan.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#111827]">
              Ruang Lingkup &amp; Privasi (UU PDP)
            </h3>
            <p className="mt-1.5 text-[#4b5563] leading-relaxed">
              Sesuai UU No. 27/2022 tentang Pelindungan Data Pribadi, dataset ini
              merupakan agregat makro publik dan tidak memuat data pribadi
              sensitif (NIK, nama, atau riwayat individu).
            </p>
          </div>
        </div>

        <div className="border-t border-[#eceef4] pt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-bold text-[#111827]">Referensi Resmi:</span>
          <a
            href="https://webapi.bps.go.id"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#2d2a70] hover:text-[#f16623] transition-colors"
          >
            <span>Portal WebAPI BPS</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <span className="text-[#d1d5db]">·</span>
          <a
            href="https://www.bps.go.id/id/statistics-table/2/MjA1MSMy/jumlah-penumpang-berdasarkan-moda-transportasi-kereta-api-orang.html"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#2d2a70] hover:text-[#f16623] transition-colors"
          >
            <span>BPS — Jumlah Penumpang Kereta Api</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <span className="text-[#d1d5db]">·</span>
          <a
            href="https://ppid.kai.id"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#2d2a70] hover:text-[#f16623] transition-colors"
          >
            <span>PPID PT KAI (Persero)</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </Card>
    </section>
  );
}
