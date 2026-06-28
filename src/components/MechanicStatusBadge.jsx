import React from "react";

export default function MechanicStatusBadge({ status }) {
  const styles = {
    Aktif:    "bg-green-100 text-green-700",
    Cuti:     "bg-yellow-100 text-yellow-700",
    Nonaktif: "bg-red-100 text-red-600",
  };

  return (
    <span className={`px-4 py-1.5 rounded-full text-xs font-semibold ${styles[status] || "bg-slate-100 text-slate-600"}`}>
      {status}
    </span>
  );
}
