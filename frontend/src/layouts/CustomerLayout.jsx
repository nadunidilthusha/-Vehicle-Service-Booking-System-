// layouts/CustomerLayout.jsx – announcement bar + navbar + page + footer for every customer page
import { Outlet } from "react-router-dom";
import AnnouncementBar from "../components/customer/AnnouncementBar";
import Navbar from "../components/customer/Navbar";
import Footer from "../components/customer/Footer";

export default function CustomerLayout() {
  return (
    <div className="cust">
      <AnnouncementBar />
      <Navbar />
      <main><Outlet /></main>
      <Footer />
    </div>
  );
}
