// App.jsx – wraps the app with the shared providers
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import { SiteProvider } from "./context/SiteContext";

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <SiteProvider>
          <AppRoutes />
        </SiteProvider>
      </ToastProvider>
    </AuthProvider>
  );
}
