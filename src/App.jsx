import "./assets/tailwind.css";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import MemberLayout from "./layouts/MemberLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import React, { Suspense } from "react";
import Loading from "./components/Loading";

// Admin pages
const Dashboard      = React.lazy(() => import("./pages/main/Dashboard"));
const Orders         = React.lazy(() => import("./pages/main/Orders"));
const Customers      = React.lazy(() => import("./pages/main/Customers"));
const Mechanics      = React.lazy(() => import("./pages/main/Mechanics"));
const MechanicDetail = React.lazy(() => import("./pages/main/MechanicDetail"));
const Spareparts     = React.lazy(() => import("./pages/main/Spareparts"));
const SparepartDetail = React.lazy(() => import("./pages/main/SparepartDetail"));
const Feedbacks      = React.lazy(() => import("./pages/main/Feedbacks"));
const ServiceOrders  = React.lazy(() => import("./pages/main/ServiceOrders"));

// Member pages
const MemberDashboard = React.lazy(() => import("./pages/member/MemberDashboard"));
const MemberOrders    = React.lazy(() => import("./pages/member/MemberOrders"));
const MemberCheckout  = React.lazy(() => import("./pages/member/MemberCheckout"));
const MemberFeedback  = React.lazy(() => import("./pages/member/MemberFeedback"));
const MemberServices  = React.lazy(() => import("./pages/member/MemberServices"));

// Error pages
const NotFound  = React.lazy(() => import("./pages/main/NotFound"));
const Error400  = React.lazy(() => import("./pages/main/Error400"));
const Error401  = React.lazy(() => import("./pages/main/Error401"));
const Error403  = React.lazy(() => import("./pages/main/Error403"));

// Auth pages
const Login    = React.lazy(() => import("./pages/auth/Login"));
const Register = React.lazy(() => import("./pages/auth/Register"));
const Forgot   = React.lazy(() => import("./pages/auth/Forgot"));

// Landing page
const LandingPage = React.lazy(() => import("./pages/landing/LandingPage"));

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>

        {/* ─── ADMIN ROUTES (hanya role = 'admin') ─── */}
        <Route element={<ProtectedRoute requireAdmin={true} />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard"      element={<Dashboard />} />
            <Route path="/orders"         element={<Orders />} />
            <Route path="/customers"      element={<Customers />} />
            <Route path="/mechanics"      element={<Mechanics />} />
            <Route path="/mechanics/:id"  element={<MechanicDetail />} />
            <Route path="/spareparts"     element={<Spareparts />} />
            <Route path="/spareparts/:id" element={<SparepartDetail />} />
            <Route path="/feedbacks"       element={<Feedbacks />} />
            <Route path="/service-orders"  element={<ServiceOrders />} />
            <Route path="/error-400"      element={<Error400 />} />
            <Route path="/error-401"      element={<Error401 />} />
            <Route path="/error-403"      element={<Error403 />} />
          </Route>
        </Route>

        {/* ─── MEMBER ROUTES (semua user terautentikasi) ─── */}
        <Route element={<ProtectedRoute requireAdmin={false} />}>
          <Route element={<MemberLayout />}>
            <Route path="/member"           element={<MemberDashboard />} />
            <Route path="/member/services"  element={<MemberServices />} />
            <Route path="/member/orders"    element={<MemberOrders />} />
            <Route path="/member/checkout"  element={<MemberCheckout />} />
            <Route path="/member/feedback"  element={<MemberFeedback />} />
          </Route>
        </Route>

        {/* ─── AUTH ROUTES ─── */}
        <Route element={<AuthLayout />}>
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot"   element={<Forgot />} />
        </Route>

        {/* ─── LANDING PAGE ─── */}
        <Route path="/" element={<LandingPage />} />

        <Route path="*" element={<NotFound />} />

      </Routes>
    </Suspense>
  );
}
