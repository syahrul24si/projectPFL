import React from "react";

export default function StatusBadge({ status }) {
  const styles = {
    Selesai: "bg-lime-100 text-lime-700",
    Proses: "bg-blue-100 text-blue-700",
    Menunggu: "bg-yellow-100 text-yellow-700",
  };

  return (
    <span className={`${styles[status] || "bg-gray-100 text-gray-700"} px-4 py-2 rounded-full text-xs font-semibold`}>
      {status}
    </span>
  );
}