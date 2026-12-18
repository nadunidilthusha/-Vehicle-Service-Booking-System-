// layouts/AdminLayout.jsx – sidebar + top bar around every admin page
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../components/admin/Sidebar";
import Topbar from "../components/admin/Topbar";
import ConfirmDialog from "../components/common/ConfirmDialog";
import useAuth from "../hooks/useAuth";
import useBookings from "../hooks/useBookings";

export default function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [askLogout, setAskLogout] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { bookings } = useBookings();
  const pending = bookings.filter((b) => b.status === "Pending").length;

  const doLogout = () => { logout(); navigate("/admin/login", { replace: true }); };

  return (
    <div className="admin-shell">
      <Sidebar open={menuOpen} pending={pending} onNavigate={() => setMenuOpen(false)} onLogout={() => setAskLogout(true)} />
      <div className="main">
        <Topbar pending={pending} onMenu={() => setMenuOpen(true)} />
        <main className="content"><Outlet /></main>
      </div>
      <div className={`scrim ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)} />
      <ConfirmDialog open={askLogout} title="Log out?" message="You will need to sign in again to manage bookings." confirmLabel="Log out" onConfirm={doLogout} onCancel={() => setAskLogout(false)} />
    </div>
  );
}
