import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loading from "./Loading";

export default function ProtectedRoute({ requireAdmin = false }) {
  const { session, profile, loadingProfile } = useAuth();

  // Tunggu hingga session & profile selesai dimuat
  if (session === undefined || loadingProfile) return <Loading />;

  // Belum login → ke halaman login
  if (!session) return <Navigate to="/login" replace />;

  // Profile belum ada → tunggu (loading)
  if (!profile) return <Loading />;

  if (requireAdmin) {
    // Route admin: kalau bukan admin, redirect ke member dashboard
    if (profile.role !== "admin") return <Navigate to="/member" replace />;
  } else {
    // Route member: kalau admin coba akses /member, redirect ke admin dashboard
    if (profile.role === "admin") return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
