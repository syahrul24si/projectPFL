import React from "react";

export default function SelectDropdown({ options = [], value, onChange }) {
  return (
    <select
      value={value}
      onChange={onChange}
      className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
    >
      {options.map((opt, index) => (
        <option key={index} value={opt}>{opt}</option>
      ))}
    </select>
  );
}
