// apps/AdminApp.jsx – ONLY the admin panel (run with `npm run dev:admin`)
import AdminRoutes from "../routes/AdminRoutes";
import { AuthProvider } from "../context/AuthContext";
import { ToastProvider } from "../context/ToastContext";
import { SiteProvider } from "../context/SiteContext";

export default function AdminApp() {
  return (
    <AuthProvider>
      <ToastProvider>
        <SiteProvider>
          <AdminRoutes />
        </SiteProvider>
      </ToastProvider>
    </AuthProvider>
  );
}
