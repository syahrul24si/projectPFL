import React from "react";

export default function AuthInput({ type = "text", placeholder, value, onChange, icon: Icon }) {
  return (
    <div className="relative">
      {Icon && (
        <Icon
          size={17}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        />
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full bg-slate-50 border border-slate-200 rounded-xl py-3 text-sm text-slate-800
          placeholder:text-slate-400 outline-none
          focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all
          ${Icon ? "pl-11 pr-4" : "px-4"}`}
      />
    </div>
  );
}
