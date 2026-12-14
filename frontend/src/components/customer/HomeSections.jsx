// components/customer/HomeSections.jsx – the sections of the home page below the hero
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../common/Icon";
import Photo from "./Photo";
import ServiceCard from "./ServiceCard";
import Loader from "../common/Loader";
import { useSite } from "../../context/SiteContext";
import { PHOTOS } from "../../utils/constants";

export function ServicesSection({ services, loading }) {
  return (
    <div className="svc-card">
      <section className="block" id="services">
        <div className="sec-head rv"><h2>Services for every vehicle</h2><p>Select a service to start your booking. We confirm the final price when you arrive.</p></div>
        {loading ? <Loader /> : <div className="services">{services.map((s) => <ServiceCard key={s._id} service={s} />)}</div>}
      </section>
    </div>
  );
}

function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    let raf;
    const run = () => {
      let t0 = null;
      const step = (t) => {
        t0 = t0 ?? t;
        const p = Math.min((t - t0) / 1400, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) { setN(to); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <b ref={ref}>{n.toLocaleString()}{suffix}</b>;
}

export function StatsStrip() {
  return (
    <div className="hstats rv">
      <div><CountUp to={12500} suffix="+" /><span>Vehicles serviced</span></div>
      <div><CountUp to={98} suffix="%" /><span>Happy customers</span></div>
      <div><CountUp to={25} suffix="+" /><span>Expert mechanics</span></div>
      <div><CountUp to={2} suffix=" min" /><span>To book online</span></div>
    </div>
  );
}

export function StepsSection() {
  const steps = [
    ["car", "Enter vehicle details", "Your name, number and vehicle number."],
    ["cal", "Pick date and time", "Only open time slots are shown."],
    ["shield", "Get your reference", "We approve most bookings the same day."],
  ];
  return (
    <section className="block">
      <div className="sec-head rv"><h2>Book in three easy steps</h2></div>
      <div className="steps">
        {steps.map(([icon, title, text]) => (
          <div className="step rv" key={title}><div className="n"><Icon name={icon} /></div><h3>{title}</h3><p>{text}</p></div>
        ))}
      </div>
    </section>
  );
}

export function WhySection() {
  const { site } = useSite();
  const items = [
    ["bolt", "Fast turnaround", "Most services are done while you wait or within the day."],
    ["tag", "Clear, honest pricing", "No surprise charges. We confirm costs before any work starts."],
    ["leaf", "Eco-friendly workshop", "Responsible oil disposal and recycled parts packaging."],
  ];
  return (
    <section className="block">
      <div className="why rv">
        <div>
          <h2>Why drivers choose {site.brandA}{site.brandB}</h2>
          <ul>
            {items.map(([icon, title, text]) => (
              <li key={title}><i><Icon name={icon} /></i><div><b>{title}</b><p>{text}</p></div></li>
            ))}
          </ul>
        </div>
        <div data-ph="why">
          <svg viewBox="0 0 320 260" role="img" aria-label="Gears illustration">
            <circle cx="160" cy="130" r="120" fill="#fff" />
            <g className="gear" fill="none" stroke="#16a34a" strokeWidth="9" strokeLinecap="round"><circle cx="130" cy="120" r="38" /><circle cx="130" cy="120" r="12" fill="#d3f1df" /><path d="M130 66v14M130 160v14M76 120h14M170 120h14M92 82l10 10M158 148l10 10M168 82l-10 10M102 148l-10 10" /></g>
            <g className="gear r" fill="none" stroke="#0b6b32" strokeWidth="7" strokeLinecap="round"><circle cx="208" cy="172" r="26" /><circle cx="208" cy="172" r="8" fill="#d3f1df" /><path d="M208 136v10M208 198v10M172 172h10M234 172h10M182 146l7 7M227 191l7 7M234 146l-7 7M189 191l-7 7" /></g>
            <path d="M60 220h200" stroke="#a3e635" strokeWidth="6" strokeLinecap="round" />
          </svg>
          <Photo src={PHOTOS.workshop} alt="Mechanics working in a bright workshop" />
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  const reviews = [
    ["N", "Nimal P.", "Full service", "Booked in two minutes and the car was ready by lunch. Very smooth."],
    ["S", "Sanduni R.", "Brake service", "Great communication and fair pricing. I'll use the online booking again."],
    ["K", "Kasun W.", "AC service", "Clean workshop, friendly team, and no surprise charges at all."],
  ];
  return (
    <section className="block">
      <div className="sec-head rv"><h2>What our customers say</h2></div>
      <div className="reviews">
        {reviews.map(([letter, name, service, text]) => (
          <div className="rev rv" key={name}>
            <div className="stars">★★★★★</div><p>{text}</p>
            <div className="who"><span>{letter}</span><div>{name}<small>{service}</small></div></div>
          </div>
        ))}
      </div>
      <div className="banner rv">
        <div className="ph-layer" data-ph="banner"><Photo src={PHOTOS.banner} /></div>
        <h2>Ready for a smoother ride?</h2>
        <Link className="btn" to="/book">Book a service</Link>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { site } = useSite();
  const rows = [["phone", "Phone", site.phone], ["mail", "Email", site.email], ["pin", "Address", site.address], ["clock", "Hours", site.hours]];
  return (
    <section className="block" id="contact" style={{ paddingBottom: 70 }}>
      <div className="sec-head rv"><h2>Get in touch</h2></div>
      <div className="contact rv">
        {rows.map(([icon, label, value]) => (
          <div key={label}><i><Icon name={icon} /></i><span><small>{label}</small><b>{value}</b></span></div>
        ))}
      </div>
    </section>
  );
}
