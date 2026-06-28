import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Package, DollarSign, Archive, Activity } from "lucide-react";

import { supabase }  from "../../lib/supabase";
import DashboardCard from "../../components/DashboardCard";

export default function SparepartDetail() {
  const { id } = useParams();

  const [sparepart, setSparepart] = useState(null);
  const [loading,   setLoading]   = useState(true);
  const [notFound,  setNotFound]  = useState(false);

  useEffect(() => {
    async function fetchSparepart() {
      const { data, error } = await supabase
        .from("spareparts")
        .select("*")
        .eq("id", id)
        .single();

      if (error || !data) setNotFound(true);
      else setSparepart(data);
      setLoading(false);
    }
    fetchSparepart();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (notFound) {
    return (
      <DashboardCard>
        <p className="text-slate-500 mb-4">Data sparepart tidak ditemukan.</p>
        <Link to="/spareparts" className="inline-flex items-center gap-2 text-sm text-blue-600 font-semibold hover:underline">
          <ArrowLeft size={16} /> Kembali ke daftar sparepart
        </Link>
      </DashboardCard>
    );
  }

  const statusLabel = sparepart.stock > 20 ? "Ready" : sparepart.stock > 0 ? "Low Stock" : "Habis";
  const statusStyle = sparepart.stock > 20
    ? "bg-green-100 text-green-700"
    : sparepart.stock > 0
    ? "bg-yellow-100 text-yellow-700"
    : "bg-red-100 text-red-600";

  const infoItems = [
    { icon: DollarSign, label: "Harga Satuan",  value: `Rp ${Number(sparepart.price).toLocaleString("id-ID")}` },
    { icon: Archive,    label: "Stok Tersedia", value: `${sparepart.stock} pcs` },
    { icon: Activity,   label: "Status Stok",   value: null, badge: true },
  ];

  return (
    <div className="space-y-6 max-w-2xl">
      <Link to="/spareparts"
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 font-semibold transition">
        <ArrowLeft size={16} /> Kembali ke daftar sparepart
      </Link>

      {/* Card utama */}
      <DashboardCard>
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center flex-shrink-0">
            <Package size={30} className="text-blue-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-black text-slate-900">{sparepart.name}</h2>
            <p className="text-sm text-slate-400 mt-0.5 font-mono">
              SP-{sparepart.id.slice(0, 8).toUpperCase()}
            </p>
            <div className="mt-3">
              <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${statusStyle}`}>
                {statusLabel}
              </span>
            </div>
          </div>
        </div>
      </DashboardCard>

      {/* Info grid */}
      <DashboardCard>
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wide mb-4">Detail Sparepart</h3>
        <div className="grid grid-cols-2 gap-4">
          {infoItems.map(({ icon: Icon, label, value, badge }) => (
            <div key={label} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm flex-shrink-0">
                <Icon size={15} className="text-blue-500" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">{label}</p>
                {badge ? (
                  <span className={`inline-flex mt-1 px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyle}`}>
                    {statusLabel}
                  </span>
                ) : (
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">{value}</p>
                )}
              </div>
            </div>
          ))}
          <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm flex-shrink-0">
              <Archive size={15} className="text-blue-500" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Ditambahkan</p>
              <p className="text-sm font-semibold text-slate-800 mt-0.5">
                {new Date(sparepart.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
              </p>
            </div>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
}
