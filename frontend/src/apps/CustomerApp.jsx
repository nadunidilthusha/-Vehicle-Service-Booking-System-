// apps/CustomerApp.jsx – ONLY the customer website (run with `npm run dev:customer`)
import CustomerRoutes from "../routes/CustomerRoutes";
import { ToastProvider } from "../context/ToastContext";
import { SiteProvider } from "../context/SiteContext";

export default function CustomerApp() {
  return (
    <ToastProvider>
      <SiteProvider>
        <CustomerRoutes />
      </SiteProvider>
    </ToastProvider>
  );
}
