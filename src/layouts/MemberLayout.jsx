import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { Wrench, LayoutDashboard, ClipboardList, ShoppingCart, LogOut, MessageSquare, Hammer } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import MemberHeader from "./MemberHeader";

const menus = [
  { name: "Dashboard",       path: "/member",           icon: LayoutDashboard },
  { name: "Layanan Servis",  path: "/member/services",  icon: Hammer },
  { name: "Buat Pesanan",    path: "/member/checkout",  icon: ShoppingCart },
  { name: "Riwayat Pesanan", path: "/member/orders",    icon: ClipboardList },
  { name: "Feedback",        path: "/member/feedback",  icon: MessageSquare },
];

export default function MemberLayout() {
  const navigate    = useNavigate();
  const { profile } = useAuth();

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-white border-r border-slate-200 px-5 py-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-11 h-11 rounded-2xl bg-blue-600 flex items-center justify-center">
            <Wrench className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-blue-700 leading-none">BENGKEL</h1>
            <p className="text-sm text-slate-500">Member Area</p>
          </div>
        </div>

        <nav className="space-y-2">
          {menus.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/member"}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-5 py-3.5 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
                      : "text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                  }`
                }
              >
                <Icon size={18} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="absolute bottom-8 left-5 right-5 border-t border-slate-100 pt-5">
          <div className="mb-4 px-1">
            <p className="text-xs text-slate-400">Login sebagai</p>
            <p className="text-sm font-semibold text-slate-700 truncate">
              {profile?.full_name || "Member"}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-slate-500 text-sm font-semibold hover:text-red-500 transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <MemberHeader />
      <main className="ml-64 p-8">
        <Outlet />
      </main>
    </div>
  );
}
