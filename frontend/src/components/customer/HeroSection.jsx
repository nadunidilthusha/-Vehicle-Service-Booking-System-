// components/customer/HeroSection.jsx – big photo at the top of the home page
import { Link } from "react-router-dom";
import Photo from "./Photo";
import { useSite } from "../../context/SiteContext";
import { PHOTOS } from "../../utils/constants";

export default function HeroSection() {
  const { site } = useSite();
  return (
    <section className="hero-full">
      <div className="hero-photo" data-ph="hero"><Photo src={site.heroImage || PHOTOS.hero} alt="" /></div>
      <div className="hero-shade" />
      <div className="wrap hero-copy">
        <h1>{site.heroTitle} <em>{site.heroAccent}</em></h1>
        <p className="lead">{site.heroSub}</p>
        <div className="cta">
          <Link className="btn primary" to="/book">{site.heroBtn} &nbsp;→</Link>
          <Link className="btn glass" to="/#services">View services</Link>
        </div>
        <div className="hero-chips"><span>{site.hours}</span><span>Same-day approval</span><span>Certified mechanics</span></div>
      </div>
    </section>
  );
}
