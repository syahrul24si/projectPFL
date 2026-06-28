import React from "react";

export default function IconButton({ children, onClick, variant = "white", className = "" }) {
  const baseStyle = "rounded-xl px-4 py-3 text-sm flex items-center gap-2 font-medium transition-colors";
  const styles = {
    white: "bg-white border border-slate-200 text-slate-600 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200",
    gray:  "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-700",
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
}
