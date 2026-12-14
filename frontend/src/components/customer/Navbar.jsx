// components/customer/Navbar.jsx – website navigation bar
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Icon from "../common/Icon";
import { useSite } from "../../context/SiteContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { site } = useSite();
  const { pathname, hash } = useLocation();
  const close = () => setOpen(false);

  const items = [
    { to: "/", label: "Home", on: pathname === "/" && !hash },
    { to: "/#services", label: "Services", on: pathname === "/" && hash === "#services" },
    { to: "/#contact", label: "Contact", on: pathname === "/" && hash === "#contact" },
    { to: "/my-booking", label: "My booking", on: pathname === "/my-booking" },
  ];

  return (
    <header className="top">
      <div className="wrap nav">
        <Link to="/" className="logo" onClick={close}>
          <i><Icon name="leaf" /></i>
          <span>{site.brandA}<b>{site.brandB}</b></span>
        </Link>
        <nav aria-label="Main">
          <button className="menu-btn" aria-expanded={open} aria-controls="nav-list" onClick={() => setOpen(!open)}>Menu</button>
          <ul id="nav-list" className={open ? "open" : ""}>
            {items.map((i) => (
              <li key={i.label}><Link className={`link ${i.on ? "on" : ""}`} to={i.to} onClick={close}>{i.label}</Link></li>
            ))}
            <li><Link className="btn primary sm" to="/book" onClick={close}>Book a service</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
