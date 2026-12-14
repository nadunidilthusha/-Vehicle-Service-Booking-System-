// components/admin/StatCard.jsx – one of the four numbers at the top of the dashboard
import { useEffect, useState } from "react";
import Icon from "../common/Icon";

export default function StatCard({ icon, label, value, hint, tone = "c1", delay = 0 }) {
  const [shown, setShown] = useState(0);

  // number counts up from 0
  useEffect(() => {
    let raf, start;
    const step = (t) => {
      start = start ?? t;
      const p = Math.min((t - start) / 900, 1);
      setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <div className="card stat rise" style={{ animationDelay: `${delay}ms` }}>
      <div className={`si ${tone}`}><Icon name={icon} /></div>
      <div>
        <span>{label}</span>
        <b>{shown}</b>
        <small>{hint}</small>
      </div>
    </div>
  );
}
