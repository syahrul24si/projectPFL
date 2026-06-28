import React from "react";

export default function DashboardButton({ children, onClick, variant = "outline", className = "" }) {
  const baseStyle = "text-sm transition-all rounded-xl font-semibold";
  const styles = {
    outline:      "border border-slate-200 px-4 py-3 text-slate-600 hover:bg-slate-50",
    outlineSmall: "border border-slate-200 px-3 py-2 text-slate-600 hover:bg-slate-50",
    solid:        "w-full bg-blue-600 text-white py-4 hover:bg-blue-700 shadow-md shadow-blue-100",
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
}
