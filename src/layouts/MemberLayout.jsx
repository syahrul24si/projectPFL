import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { Wrench, LayoutDashboard, ClipboardList, ShoppingCart, LogOut } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

const menus = [
  { name: "Dashboard", path: "/member",          icon: LayoutDashboard },
  { name: "Riwayat Pesanan", path: "/member/orders",  icon: ClipboardList },
  { name: "Buat Pesanan",    path: "/member/checkout", icon: ShoppingCart },
];

export default function MemberLayout() {
  const navigate    = useNavigate();
  const { profile } = useAuth();

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-white border-r border-gray-100 px-5 py-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-11 h-11 rounded-2xl bg-lime-300 flex items-center justify-center">
            <Wrench className="text-lime-700" size={28} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-lime-700 leading-none">BENGKEL</h1>
            <p className="text-sm text-gray-500">Member Area</p>
          </div>
        </div>

        <nav className="space-y-3">
          {menus.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/member"}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-5 py-4 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? "bg-lime-300 text-gray-950 shadow-sm"
                      : "text-gray-500 hover:bg-lime-50 hover:text-lime-700"
                  }`
                }
              >
                <Icon size={20} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="absolute bottom-8 left-5 right-5 border-t border-gray-100 pt-5">
          <div className="mb-4 px-1">
            <p className="text-xs text-gray-400">Login sebagai</p>
            <p className="text-sm font-semibold text-gray-700 truncate">{profile?.full_name || "Member"}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-4 text-gray-500 font-semibold hover:text-red-500 transition"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-64 p-8">
        <Outlet />
      </main>
    </div>
  );
}
