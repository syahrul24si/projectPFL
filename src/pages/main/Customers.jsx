import { useEffect, useRef, useState } from "react";
import {
  MoreHorizontal,
  Search,
  Filter,
  FileDown,
  UserCircle,
} from "lucide-react";

import customers from "../../data/customers";

export default function Customers() {
  const searchInputRef = useRef(null);

  const [searchKeyword, setSearchKeyword] = useState("");
  const [membershipFilter, setMembershipFilter] = useState("Semua Pelanggan");
  const [filteredCustomers, setFilteredCustomers] = useState([]);

  useEffect(() => {
    setFilteredCustomers(customers.slice(0, 10));
    searchInputRef.current?.focus();
  }, []);

  useEffect(() => {
    const result = customers.filter((item) => {
      const keyword = searchKeyword.toLowerCase();

      const matchSearch =
        item.nama.toLowerCase().includes(keyword) ||
        item.kendaraan.toLowerCase().includes(keyword) ||
        item.customerId.toLowerCase().includes(keyword);

      const matchMembership =
        membershipFilter === "Semua Pelanggan" ||
        item.membership === membershipFilter ||
        item.status === membershipFilter.replace("Pelanggan ", "");

      return matchSearch && matchMembership;
    });

    setFilteredCustomers(result.slice(0, 10));
  }, [searchKeyword, membershipFilter]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <select
          value={membershipFilter}
          onChange={(e) => setMembershipFilter(e.target.value)}
          className="bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-600"
        >
          <option>Semua Pelanggan</option>
          <option>Gold</option>
          <option>Silver</option>
          <option>Aktif</option>
        </select>

        <button className="bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
          <FileDown size={16} />
          Import
        </button>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <div className="flex justify-between mb-5">
          <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 w-full max-w-md">
            <Search size={18} className="text-gray-400" />
            <input
              ref={searchInputRef}
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="bg-transparent outline-none text-sm w-full"
              placeholder="Cari nama pelanggan atau kendaraan..."
            />
          </div>

          <button className="ml-4 bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
            <Filter size={16} />
            Filters
          </button>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b border-gray-100">
              <th className="py-4 w-10">
                <input type="checkbox" />
              </th>
              <th>ID Customer</th>
              <th>Nama Customer</th>
              <th>Kontak</th>
              <th>Kendaraan</th>
              <th>Membership</th>
              <th>Riwayat Service</th>
              <th>Status</th>
              <th className="text-right">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-100 hover:bg-lime-50/40 transition"
                >
                  <td className="py-5">
                    <input type="checkbox" />
                  </td>

                  <td className="font-semibold text-gray-700">
                    {item.customerId}
                  </td>

                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-lime-100 flex items-center justify-center">
                        <UserCircle size={24} className="text-lime-600" />
                      </div>

                      <div>
                        <span className="font-semibold text-gray-800 block">
                          {item.nama}
                        </span>
                        <span className="text-xs text-gray-400">
                          @{item.username}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="font-medium text-gray-700">
                      {item.telepon}
                    </div>
                    <div className="text-xs text-gray-400">{item.email}</div>
                  </td>

                  <td>{item.kendaraan}</td>

                  <td>
                    <span className="px-4 py-2 rounded-full text-xs font-semibold bg-lime-100 text-lime-700">
                      {item.membership}
                    </span>
                  </td>

                  <td>
                    <div className="font-medium text-gray-700">
                      {item.lastService}
                    </div>
                    <div className="text-xs text-gray-400">
                      {item.totalTransaksi} transaksi
                    </div>
                  </td>

                  <td>
                    <span
                      className={`px-4 py-2 rounded-full text-xs font-semibold ${
                        item.status === "Aktif"
                          ? "bg-lime-100 text-lime-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="text-right">
                    <button className="p-2 hover:bg-gray-100 rounded-lg inline-flex">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="text-center py-8 text-gray-400">
                  Data customer tidak ditemukan
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="flex justify-between items-center mt-6 text-sm text-gray-400">
          <p>
            Show result: {filteredCustomers.length} dari {customers.length}
          </p>

          <div className="flex items-center gap-3">
            <button className="px-3 py-1 rounded-lg bg-black text-white">
              1
            </button>
            <button>2</button>
            <button>3</button>
            <button>...</button>
          </div>
        </div>
      </div>
    </div>
  );
}