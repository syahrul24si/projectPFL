import { Link } from "react-router-dom";
import {
  MoreHorizontal,
  Filter,
  FileDown,
  UserCircle,
} from "lucide-react";

// Import Komponen Reusable Baru & Lama
import DashboardCard from "../../components/DashboardCard";
import SearchFilter from "../../components/SearchFilter";
import MechanicStatusBadge from "../../components/MechanicStatusBadge";
import IconButton from "../../components/IconButton";
import Pagination from "../../components/Pagination";
import SelectDropdown from "../../components/SelectDropdown";

const mechanics = [
  { id: 1, nama: "Andi Pratama", spesialis: "Mesin", pengalaman: "5 Tahun", status: "Aktif" },
  { id: 2, nama: "Deni Saputra", spesialis: "Kelistrikan", pengalaman: "4 Tahun", status: "Aktif" },
  { id: 3, nama: "Rizky Maulana", spesialis: "Body Repair", pengalaman: "3 Tahun", status: "Cuti" },
  { id: 4, nama: "Fajar Nugroho", spesialis: "General Service", pengalaman: "6 Tahun", status: "Aktif" },
];

export default function Mechanics() {
  return (
    <div className="space-y-6">
      {/* PANEL CONTROL ATAS */}
      <div className="flex items-center justify-between">
        <SelectDropdown options={["Semua Mekanik"]} />

        <div className="flex gap-3">
          <IconButton variant="white">
            <FileDown size={16} /> Import
          </IconButton>
        </div>
      </div>

      {/* BOX DATA UTAMA */}
      <DashboardCard className="p-5">
        {/* CARI & FILTER */}
        <div className="flex justify-between mb-5">
          <SearchFilter placeholder="Cari nama mekanik atau spesialis..." />
          <IconButton variant="gray" className="ml-4">
            <Filter size={16} /> Filters
          </IconButton>
        </div>

        {/* TABEL DATA */}
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b border-gray-100">
              <th className="py-4 w-10">
                <input type="checkbox" />
              </th>
              <th>ID Mekanik</th>
              <th>Nama Mekanik</th>
              <th>Spesialis</th>
              <th>Pengalaman</th>
              <th>Status</th>
              <th className="text-right">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {mechanics.map((item) => (
              <tr
                key={item.id}
                className="border-b border-gray-100 hover:bg-lime-50/40 transition"
              >
                <td className="py-5">
                  <input type="checkbox" />
                </td>

                <td className="font-semibold text-gray-700">
                  MK-{String(item.id).padStart(3, "0")}
                </td>

                <td>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-lime-100 flex items-center justify-center">
                      <UserCircle size={24} className="text-lime-600" />
                    </div>
                    <span className="font-semibold text-gray-800">{item.nama}</span>
                  </div>
                </td>

                <td>{item.spesialis}</td>
                <td>{item.pengalaman}</td>

                <td>
                  <MechanicStatusBadge status={item.status} />
                </td>

                <td className="text-right">
                  <Link
                    to={`/mechanics/${item.id}`}
                    className="p-2 hover:bg-gray-100 rounded-lg inline-flex"
                  >
                    <MoreHorizontal size={20} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* PAGINATION */}
        <Pagination totalResult={mechanics.length} />
      </DashboardCard>
    </div>
  );
} 