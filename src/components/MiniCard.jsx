import React from "react";

export default function MiniCard({ label, value }) {
  return (
    <div className="border rounded-xl p-4">
      <p className="text-gray-500 text-sm">{label}</p>
      <h4 className="font-bold text-lg mt-1">{value}</h4>
    </div>
  );
}