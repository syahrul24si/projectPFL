import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar />
      <Header />
      <main className="ml-64 p-8">
        <Outlet />
      </main>
    </div>
  );
}
