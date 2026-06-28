import React from "react";

export default function StatusBadge({ status }) {
  const styles = {
    Selesai:  "bg-green-100 text-green-700",
    Proses:   "bg-blue-100 text-blue-700",
    Menunggu: "bg-yellow-100 text-yellow-700",
    Batal:    "bg-red-100 text-red-600",
  };

  return (
    <span className={`${styles[status] || "bg-slate-100 text-slate-600"} px-4 py-1.5 rounded-full text-xs font-semibold`}>
      {status}
    </span>
  );
}
