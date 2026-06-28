import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Phone, Wrench, Clock, Activity } from "lucide-react";

import { supabase }        from "../../lib/supabase";
import MechanicStatusBadge from "../../components/MechanicStatusBadge";
import DashboardCard       from "../../components/DashboardCard";

const AVATAR_COLORS = [
  "bg-blue-500", "bg-violet-500", "bg-emerald-500",
  "bg-amber-500", "bg-rose-500",  "bg-cyan-500",
];
function avatarColor(name) {
  return AVATAR_COLORS[(name?.charCodeAt(0) || 0) % AVATAR_COLORS.length];
}
function getInitials(name) {
  if (!name) return "?";
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}

export default function MechanicDetail() {
  const { id } = useParams();

  const [mechanic, setMechanic] = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function fetchMechanic() {
      const { data, error } = await supabase
        .from("mechanics")
        .select("*")
        .eq("id", id)
        .single();

      if (error || !data) {
        setNotFound(true);
      } else {
        setMechanic(data);
      }
      setLoading(false);
    }

    fetchMechanic();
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
        <p className="text-slate-500 mb-4">Data mekanik tidak ditemukan.</p>
        <Link to="/mechanics" className="inline-flex items-center gap-2 text-sm text-blue-600 font-semibold hover:underline">
          <ArrowLeft size={16} /> Kembali ke daftar mekanik
        </Link>
      </DashboardCard>
    );
  }

  const infoItems = [
    { icon: Phone,    label: "Nomor Telepon", value: mechanic.phone      || "—" },
    { icon: Wrench,   label: "Spesialis",     value: mechanic.specialist || "—" },
    { icon: Clock,    label: "Pengalaman",    value: mechanic.experience || "—" },
    { icon: Activity, label: "Status",        value: mechanic.status },
  ];

  return (
    <div className="space-y-6 max-w-2xl">

      {/* Tombol kembali */}
      <Link
        to="/mechanics"
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 font-semibold transition"
      >
        <ArrowLeft size={16} /> Kembali ke daftar mekanik
      </Link>

      {/* Card profil */}
      <DashboardCard>
        <div className="flex items-start gap-5">
          {/* Avatar besar */}
          <div className={`w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 ${avatarColor(mechanic.name)}`}>
            <span className="text-white text-2xl font-black">{getInitials(mechanic.name)}</span>
          </div>

          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-black text-slate-900">{mechanic.name}</h2>
                <p className="text-sm text-slate-400 mt-0.5">
                  ID Mekanik: <span className="font-mono font-semibold text-slate-600">MK-{mechanic.id.slice(0, 8).toUpperCase()}</span>
                </p>
              </div>
              <MechanicStatusBadge status={mechanic.status} />
            </div>

            {/* Badge spesialis */}
            <div className="mt-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-100 text-blue-700 text-sm font-semibold rounded-xl">
                <Wrench size={13} /> {mechanic.specialist || "—"}
              </span>
            </div>
          </div>
        </div>
      </DashboardCard>

      {/* Card detail info */}
      <DashboardCard>
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wide mb-4">Informasi Detail</h3>
        <div className="grid grid-cols-2 gap-4">
          {infoItems.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm flex-shrink-0">
                <Icon size={15} className="text-blue-500" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">{label}</p>
                {label === "Status" ? (
                  <MechanicStatusBadge status={value} />
                ) : (
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">{value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>

      {/* Tanggal bergabung */}
      <p className="text-xs text-slate-400 text-center">
        Bergabung sejak{" "}
        <span className="font-semibold text-slate-500">
          {new Date(mechanic.created_at).toLocaleDateString("id-ID", {
            day: "numeric", month: "long", year: "numeric",
          })}
        </span>
      </p>
    </div>
  );
}
