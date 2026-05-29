import React from "react";
import { Search } from "lucide-react";

export default function SearchFilter({ placeholder, value, onChange }) {
  return (
    <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 w-full max-w-md">
      <Search size={18} className="text-gray-400" />
      <input
        type="text"
        value={value}
        onChange={onChange}
        className="bg-transparent outline-none text-sm w-full"
        placeholder={placeholder}
      />
    </div>
  );
}