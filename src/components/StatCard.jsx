import React from "react";
import { MoreVertical } from "lucide-react";
import DashboardCard from "./DashboardCard";

export default function StatCard({ title, value, desc, icon: Icon }) {
  return (
    <DashboardCard className="flex justify-between">
      <div>
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
            <Icon className="text-blue-600" />
          </div>
          <h3 className="font-bold text-slate-700">{title}</h3>
        </div>

        <h2 className="text-3xl font-bold text-slate-900">{value}</h2>
        <p className="text-sm text-slate-500 mt-2">
          <span className="text-blue-600 font-bold">↗ </span>
          {desc}
        </p>
      </div>

      <div className="flex flex-col justify-between items-end">
        <MoreVertical size={20} className="text-slate-400" />
        <div className="flex items-end gap-2">
          <span className="w-4 h-10 rounded bg-slate-800"></span>
          <span className="w-4 h-7 rounded bg-yellow-400"></span>
          <span className="w-4 h-12 rounded bg-slate-800"></span>
          <span className="w-4 h-9 rounded bg-blue-500"></span>
        </div>
      </div>
    </DashboardCard>
  );
}
