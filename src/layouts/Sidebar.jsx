import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Package,
  Wrench,
  LogOut,
  MessageSquare,
  ClipboardList,
} from "lucide-react";
import { supabase } from "../lib/supabase";

const menus = [
  { name: "Dashboard",          path: "/dashboard",        icon: LayoutDashboard },
  { name: "Mekanik",            path: "/mechanics",        icon: Users },
  { name: "Sparepart",          path: "/spareparts",       icon: Package },
  { name: "Pelanggan",          path: "/customers",        icon: Users },
  { name: "Pesanan Sparepart",  path: "/orders",           icon: Package },
  { name: "Pesanan Layanan",    path: "/service-orders",   icon: Wrench },
  { name: "Feedback",           path: "/feedbacks",        icon: MessageSquare },
];

export default function Sidebar() {
  const navigate = useNavigate();

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/login");
  }

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-white border-r border-slate-200 px-5 py-6">
      <div className="flex items-center gap-3 mb-12">
        <div className="w-11 h-11 rounded-2xl bg-blue-600 flex items-center justify-center">
          <Wrench className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-blue-700 leading-none">BENGKEL</h1>
          <p className="text-sm text-slate-500">Management System</p>
        </div>
      </div>

      <nav className="space-y-2">
        {menus.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/dashboard"}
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
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 text-slate-500 text-sm font-semibold hover:text-red-500 transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
