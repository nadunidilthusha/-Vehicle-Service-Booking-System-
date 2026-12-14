// components/admin/Topbar.jsx – search box, date and pending-bookings bell
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../common/Icon";

export default function Topbar({ pending, onMenu }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const onKeyDown = (e) => {
    if (e.key === "Enter" && q.trim()) {
      navigate(`/admin/bookings?q=${encodeURIComponent(q.trim())}`);
      setQ("");
    }
  };

  return (
    <header className="bar">
      <button className="menu" onClick={onMenu} aria-label="Open menu"><Icon name="menu" /></button>
      <div className="gsearch">
        <Icon name="search" />
        <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKeyDown} placeholder="Search bookings, customers, vehicles…" aria-label="Search bookings" />
      </div>
      <span className="date">
        {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
      </span>
      <Link className="ib" to="/admin/bookings?tab=Pending" title="Pending bookings" aria-label="Pending bookings">
        <Icon name="bell" />
        {pending > 0 && <b>{pending}</b>}
      </Link>
    </header>
  );
}
