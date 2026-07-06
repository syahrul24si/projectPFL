import React from "react";

// Support key bahasa Indonesia maupun key dari Supabase (bahasa Inggris)
const styles = {
  // Key Indonesia
  Selesai:    "bg-green-100 text-green-700",
  Proses:     "bg-blue-100 text-blue-700",
  Menunggu:   "bg-yellow-100 text-yellow-700",
  Batal:      "bg-red-100 text-red-600",
  // Key Supabase
  completed:  "bg-green-100 text-green-700",
  processing: "bg-yellow-100 text-yellow-700",
  pending:    "bg-blue-100 text-blue-700",
  cancelled:  "bg-red-100 text-red-600",
};

const labels = {
  completed:  "Selesai",
  processing: "Diproses",
  pending:    "Menunggu",
  cancelled:  "Dibatalkan",
};

export default function StatusBadge({ status }) {
  const display = labels[status] || status;
  return (
    <span className={`${styles[status] || "bg-slate-100 text-slate-600"} px-3 py-1 rounded-full text-xs font-semibold`}>
      {display}
    </span>
  );
}
