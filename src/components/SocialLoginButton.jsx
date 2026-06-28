import React from "react";

export default function SocialLoginButton({ children, onClick, icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-center gap-2.5 border border-slate-200 bg-white
        hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98]
        transition-all rounded-xl py-3 text-sm font-semibold text-slate-700 shadow-sm"
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
}
