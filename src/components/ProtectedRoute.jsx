import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loading from "./Loading";

export default function ProtectedRoute({ requireAdmin = false }) {
  const { session, profile, loadingProfile } = useAuth();

  // Belum tahu status session → tunggu
  if (session === undefined || loadingProfile) return <Loading />;

  // Belum login → ke login
  if (!session) return <Navigate to="/login" replace />;

  // Sudah login tapi profile masih null (RLS error / belum terbuat)
  // Jangan stuck — anggap member biasa
  const role = profile?.role ?? "member";

  if (requireAdmin && role !== "admin") {
    return <Navigate to="/member" replace />;
  }

  if (!requireAdmin && role === "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
