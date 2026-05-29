import React from "react";

export default function Pagination({ totalResult = 0 }) {
  return (
    <div className="flex justify-between items-center mt-6 text-sm text-gray-400">
      <p>Show result: {totalResult}</p>

      <div className="flex items-center gap-3">
        <button className="px-3 py-1 rounded-lg bg-black text-white font-medium">1</button>
        <button className="hover:text-gray-600">2</button>
        <button className="hover:text-gray-600">3</button>
        <button className="cursor-default">...</button>
      </div>
    </div>
  );
}