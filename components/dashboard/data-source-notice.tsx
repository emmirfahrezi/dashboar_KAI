import React from "react";

export function DataSourceNotice() {
  return (
    <div className="rounded-lg border border-[#e2e6f0] border-l-4 border-l-[#2d2a70] bg-white px-4 py-3 text-xs text-[#374151]">
      <strong className="font-semibold text-[#111827]">
        Catatan cakupan data:{" "}
      </strong>
      <span>
        Angka tren tahunan 2015–2026 diambil dari seri BPS yang belum mencakup
        kereta bandara, MRT, LRT, dan Whoosh. Rincian moda tahun 2024
        menggunakan cakupan yang lebih luas sehingga tidak boleh dijumlahkan
        langsung tanpa penjelasan metodologi.
      </span>
    </div>
  );
}
