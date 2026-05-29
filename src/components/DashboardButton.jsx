import React from "react";

export default function DashboardButton({ children, onClick, variant = "outline", className = "" }) {
  const baseStyle = "text-sm transition-all rounded-xl font-semibold";
  const styles = {
    outline: "border px-4 py-3 text-gray-700 hover:bg-gray-50",
    outlineSmall: "border px-3 py-2 text-gray-700 hover:bg-gray-50",
    solid: "w-full bg-lime-500 text-white py-4 hover:bg-lime-600 shadow-md shadow-lime-100",
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
}