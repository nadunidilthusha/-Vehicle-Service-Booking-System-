// components/admin/StatusDonut.jsx – donut chart of booking statuses (donut on the left, legend on the right)
import { STATUSES } from "../../utils/constants";

const COLORS = { Pending: "#f59e0b", Approved: "#3b82f6", Completed: "#16a34a", Rejected: "#ef4444", Cancelled: "#94a3b8" };
const R = 56;
const CIRC = 2 * Math.PI * R;

export default function StatusDonut({ counts }) {
  let offset = 0;
  return (
    <section className="card rise" style={{ animationDelay: ".3s" }}>
      <div className="ch"><h3>Booking status</h3></div>
      <div className="cb dnrow">
        <div className="dn">
          <svg viewBox="0 0 140 140" aria-hidden="true">
            <circle cx="70" cy="70" r={R} fill="none" stroke="#eef5f0" strokeWidth="16" />
            {STATUSES.map((s) => {
              const len = counts.All ? (CIRC * counts[s]) / counts.All : 0;
              const el = (
                <circle key={s} cx="70" cy="70" r={R} fill="none" stroke={COLORS[s]} strokeWidth="16" className="arc"
                  strokeDasharray={`${len} ${CIRC - len}`} strokeDashoffset={-offset} transform="rotate(-90 70 70)" />
              );
              offset += len;
              return el;
            })}
          </svg>
          <div className="dc"><b>{counts.All}</b><small>bookings</small></div>
        </div>
        <ul className="lg">
          {STATUSES.map((s) => (
            <li key={s}>
              <i style={{ background: COLORS[s] }} />{s}<b>{counts[s]}</b>
              <small>{counts.All ? Math.round((counts[s] / counts.All) * 100) : 0}%</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
