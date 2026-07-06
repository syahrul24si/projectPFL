import React from "react";

const COLORS = [
  "bg-blue-500", "bg-violet-500", "bg-emerald-500",
  "bg-amber-500", "bg-rose-500",  "bg-cyan-500",
];

function getColor(name) {
  return COLORS[(name?.charCodeAt(0) || 0) % COLORS.length];
}

function getInitials(name) {
  if (!name) return "?";
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}

/**
 * Avatar inisial berwarna konsisten berdasarkan nama.
 * @param {string} name   - Nama yang dipakai untuk menentukan warna & inisial
 * @param {string} size   - Ukuran: "sm" (w-7 h-7), "md" (w-9 h-9, default), "lg" (w-12 h-12), "xl" (w-20 h-20)
 * @param {string} shape  - "circle" (rounded-full, default) atau "rounded" (rounded-2xl)
 */
export default function Avatar({ name, size = "md", shape = "circle" }) {
  const sizeClass = {
    sm: "w-7 h-7 text-xs",
    md: "w-9 h-9 text-xs",
    lg: "w-12 h-12 text-sm",
    xl: "w-20 h-20 text-2xl",
  }[size] || "w-9 h-9 text-xs";

  const shapeClass = shape === "rounded" ? "rounded-2xl" : "rounded-full";

  return (
    <div className={`${getColor(name)} ${sizeClass} ${shapeClass} flex items-center justify-center flex-shrink-0`}>
      <span className="text-white font-black leading-none">{getInitials(name)}</span>
    </div>
  );
}
