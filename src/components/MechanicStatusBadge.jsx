import React from "react";

export default function MechanicStatusBadge({ status }) {
  const styles = {
    Aktif: "bg-lime-100 text-lime-700",
    Cuti: "bg-yellow-100 text-yellow-700",
    Nonaktif: "bg-red-100 text-red-700",
  };

  return (
    <span className={`px-4 py-2 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"}`}>
      {status}
    </span>
  );
}