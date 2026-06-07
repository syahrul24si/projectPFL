import {
  MoreHorizontal,
  Search,
  Filter,
  FileDown,
  ClipboardList,
} from "lucide-react";

import orders from "../../data/orders";

export default function Orders() {
  const displayedOrders = orders.slice(0, 10);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <select className="bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-600">
          <option>Semua Transaksi</option>
          <option>Menunggu</option>
          <option>Diproses</option>
          <option>Selesai</option>
          <option>Dibatalkan</option>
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
              className="bg-transparent outline-none text-sm w-full"
              placeholder="Cari transaksi atau nama pelanggan..."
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
              <th>ID Order</th>
              <th>Nama Customer</th>
              <th>Jenis Service</th>
              <th>Tanggal</th>
              <th>Pembayaran</th>
              <th>Promo</th>
              <th>Total</th>
              <th>Status</th>
              <th className="text-right">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {displayedOrders.map((item) => (
              <tr
                key={item.id}
                className="border-b border-gray-100 hover:bg-lime-50/40 transition"
              >
                <td className="py-5">
                  <input type="checkbox" />
                </td>

                <td className="font-semibold text-gray-700">
                  {item.orderId}
                </td>

                <td>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-lime-100 flex items-center justify-center">
                      <ClipboardList size={22} className="text-lime-600" />
                    </div>

                    <span className="font-semibold text-gray-800">
                      {item.customerName}
                    </span>
                  </div>
                </td>

                <td>{item.serviceType}</td>

                <td>{item.date}</td>

                <td>{item.paymentMethod}</td>

                <td>{item.promoUsed}</td>

                <td>Rp {item.totalPrice.toLocaleString("id-ID")}</td>

                <td>
                  <span
                    className={`px-4 py-2 rounded-full text-xs font-semibold ${
                      item.status === "Selesai"
                        ? "bg-lime-100 text-lime-700"
                        : item.status === "Diproses"
                        ? "bg-yellow-100 text-yellow-700"
                        : item.status === "Menunggu"
                        ? "bg-blue-100 text-blue-700"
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
            ))}
          </tbody>
        </table>

        <div className="flex justify-between items-center mt-6 text-sm text-gray-400">
          <p>Show result: {displayedOrders.length} dari {orders.length}</p>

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