// components/customer/Footer.jsx
import { useSite } from "../../context/SiteContext";
import { ADMIN_URL } from "../../utils/constants";

export default function Footer() {
  const { site } = useSite();
  return (
    <footer className="bot">
      <div className="wrap">
        <span><b>{site.brandA}{site.brandB} Auto Care</b> · © {new Date().getFullYear()}</span>
        <span>{site.hours} · {site.phone}</span>
        <a href={ADMIN_URL} style={{ opacity: 0.6 }}>Staff login</a>
      </div>
    </footer>
  );
}
