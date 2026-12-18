// routes/AdminRoutes.jsx – the admin panel pages
// adminRouteElements is also used by AppRoutes.jsx (the "everything in one app" mode).
import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "../layouts/AdminLayout";
import AdminLoginPage from "../pages/admin/AdminLoginPage";
import DashboardPage from "../pages/admin/DashboardPage";
import BookingsPage from "../pages/admin/BookingsPage";
import BookingDetailsPage from "../pages/admin/BookingDetailsPage";
import ServicesPage from "../pages/admin/ServicesPage";
import WebsiteSettingsPage from "../pages/admin/WebsiteSettingsPage";
import NotFoundPage from "../pages/NotFoundPage";

export const adminRouteElements = (
  <>
    <Route path="/admin/login" element={<AdminLoginPage />} />
    <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
      <Route index element={<DashboardPage />} />
      <Route path="bookings" element={<BookingsPage />} />
      <Route path="bookings/:id" element={<BookingDetailsPage />} />
      <Route path="services" element={<ServicesPage />} />
      <Route path="website" element={<WebsiteSettingsPage />} />
    </Route>
    <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
  </>
);

export default function AdminRoutes() {
  return (
    <Routes>
      {/* the admin app opens straight on the admin panel */}
      <Route path="/" element={<Navigate to="/admin" replace />} />
      {adminRouteElements}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
