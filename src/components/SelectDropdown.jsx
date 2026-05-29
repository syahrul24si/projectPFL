import React from "react";

export default function SelectDropdown({ options = [], value, onChange }) {
  return (
    <select 
      value={value} 
      onChange={onChange}
      className="bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-600 focus:outline-none focus:ring-1 focus:ring-lime-500"
    >
      {options.map((opt, index) => (
        <option key={index} value={opt}>{opt}</option>
      ))}
    </select>
  );
}