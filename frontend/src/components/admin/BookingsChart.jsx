// components/admin/BookingsChart.jsx – bar chart of appointments per day (7 / 14 / 30 days)
// The chart measures its own box, so it always fills the card (no empty space, no stretched text).
import { useEffect, useMemo, useRef, useState } from "react";
import { bookingsPerDay } from "../../utils/bookingStats";
import { formatDate } from "../../utils/formatDate";

const PL = 28, PB = 24, PT = 8;

export default function BookingsChart({ bookings }) {
  const [days, setDays] = useState(14);
  const [size, setSize] = useState({ w: 640, h: 170 });
  const box = useRef(null);

  useEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 50 && height > 50) setSize({ w: Math.floor(width), h: Math.floor(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { w: W, h: H } = size;
  const data = useMemo(() => bookingsPerDay(bookings, days), [bookings, days]);
  const max = Math.max(4, ...data.map((d) => d.count));
  const cw = (W - PL) / days;
  const bw = Math.max(6, Math.min(30, cw * 0.62));

  return (
    <section className="card rise" style={{ animationDelay: ".24s" }}>
      <div className="ch">
        <h3>Daily bookings</h3>
        <div className="seg">
          {[7, 14, 30].map((d) => (
            <button key={d} className={days === d ? "on" : ""} onClick={() => setDays(d)}>{d} days</button>
          ))}
        </div>
      </div>
      <div className="cb chartbox" id="chart" ref={box}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Bookings per day" key={days}>
          {[0, 1, 2, 3, 4].map((i) => {
            const y = PT + ((H - PT - PB) * i) / 4;
            return (
              <g key={i}>
                <line x1={PL} x2={W} y1={y} y2={y} className="gl" />
                <text x="0" y={y + 4} className="ax">{Math.round(max * (1 - i / 4))}</text>
              </g>
            );
          })}
          {data.map((d, i) => {
            const bh = ((H - PT - PB) * d.count) / max;
            const x = PL + i * cw + (cw - bw) / 2;
            return (
              <g key={d.key}>
                <rect className={`br ${i === days - 1 ? "tdy" : ""}`} x={x} y={H - PB - bh} width={bw} height={Math.max(bh, 2)} rx="6" style={{ animationDelay: `${i * 25}ms` }}>
                  <title>{formatDate(d.key)}: {d.count} appointment(s)</title>
                </rect>
                {(days <= 14 || i % 3 === 0) && (
                  <text className="ax" x={x + bw / 2} y={H - 6} textAnchor="middle">{d.date.getDate()}</text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
