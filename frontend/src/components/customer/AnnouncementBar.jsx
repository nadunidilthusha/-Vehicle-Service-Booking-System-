// components/customer/AnnouncementBar.jsx – green banner at the top (turned on in Admin > Edit website)
import { useSite } from "../../context/SiteContext";

export default function AnnouncementBar() {
  const { site } = useSite();
  if (!site.annOn || !site.annText) return null;
  return <div className="ann">{site.annText}</div>;
}
