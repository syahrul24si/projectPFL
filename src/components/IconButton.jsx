import React from "react";

export default function IconButton({ children, onClick, variant = "white" }) {
  const baseStyle = "rounded-xl px-4 py-3 text-sm flex items-center gap-2 font-medium transition-colors";
  const styles = {
    white: "bg-white border border-gray-100 text-gray-500 hover:bg-gray-50",
    gray: "bg-gray-50 text-gray-500 hover:bg-gray-100",
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${styles[variant]}`}>
      {children}
    </button>
  );
}