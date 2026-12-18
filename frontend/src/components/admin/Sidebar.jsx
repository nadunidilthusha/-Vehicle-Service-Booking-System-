// components/admin/Sidebar.jsx – green navigation menu on the left
import { NavLink } from "react-router-dom";
import Icon from "../common/Icon";

const LINKS = [
  { to: "/admin", label: "Dashboard", icon: "home", end: true },
  { to: "/admin/bookings", label: "Bookings", icon: "list", badge: true },
  { to: "/admin/services", label: "Service categories", icon: "wrench" },
  { to: "/admin/website", label: "Edit website", icon: "globe" },
];

export default function Sidebar({ open, pending, onNavigate, onLogout }) {
  return (
    <aside className={`side ${open ? "open" : ""}`}>
      <NavLink to="/admin" className="brand" onClick={onNavigate}>
        <i><Icon name="leaf" /></i>
        <span>GreenLane<small>Admin panel</small></span>
      </NavLink>
      <div className="sec">Manage</div>
      <nav className="nav-l" aria-label="Admin">
        {LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? "on" : "")} onClick={onNavigate}>
            <Icon name={l.icon} />
            {l.label}
            {l.badge && pending > 0 && <span className="badge">{pending}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="me">
        <span className="av">A</span>
        <div><b>Admin</b><small>Service manager</small></div>
        <button onClick={onLogout} title="Log out" aria-label="Log out"><Icon name="logout" /></button>
      </div>
    </aside>
  );
}
