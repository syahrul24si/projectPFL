import React from "react";

export default function Pagination({ totalResult = 0 }) {
  return (
    <div className="flex justify-between items-center mt-6 text-sm text-slate-400">
      <p>Show result: {totalResult}</p>

      <div className="flex items-center gap-2">
        <button className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-medium">1</button>
        <button className="px-3 py-1.5 rounded-lg hover:bg-slate-100 text-slate-600">2</button>
        <button className="px-3 py-1.5 rounded-lg hover:bg-slate-100 text-slate-600">3</button>
        <button className="cursor-default px-2 text-slate-400">...</button>
      </div>
    </div>
  );
}
