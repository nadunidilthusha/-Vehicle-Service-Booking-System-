// pages/customer/HomePage.jsx – hero, services, numbers, steps, reviews and contact details
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import HeroSection from "../../components/customer/HeroSection";
import { ServicesSection, StatsStrip, StepsSection, WhySection, ReviewsSection, ContactSection } from "../../components/customer/HomeSections";
import useServices from "../../hooks/useServices";
import useReveal from "../../hooks/useReveal";

export default function HomePage() {
  const { services, loading } = useServices();
  const { hash } = useLocation();
  useReveal([services.length, loading]);

  // "Services" and "Contact" links in the menu scroll to their section
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return undefined; }
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 80);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <>
      <HeroSection />
      <div className="wrap">
        <ServicesSection services={services} loading={loading} />
        <StatsStrip />
        <StepsSection />
        <WhySection />
        <ReviewsSection />
        <ContactSection />
      </div>
    </>
  );
}
