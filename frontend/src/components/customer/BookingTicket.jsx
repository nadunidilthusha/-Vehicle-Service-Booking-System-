// components/customer/BookingTicket.jsx – the ticket with reference, details, progress and (optional) history
import { formatDate, formatDateTime } from "../../utils/formatDate";

export default function BookingTicket({ booking: b, showHistory = false }) {
  const bad = b.status === "Rejected" || b.status === "Cancelled";
  const steps = bad ? ["Pending", b.status] : ["Pending", "Approved", "Completed"];
  const ix = steps.indexOf(b.status);
  const details = [
    ["Customer", b.customerName], ["Contact number", b.phone],
    ["Vehicle number", b.vehicleNumber], ["Selected service", b.serviceType],
    ["Appointment date", formatDate(b.date, true)], ["Appointment time", b.time],
  ];

  return (
    <article className="ticket">
      <div className="head">
        <div className="ref"><small>Booking reference</small><b>{b.reference}</b></div>
        <span className={`chip ${b.status.toLowerCase()}`}>{b.status}</span>
      </div>
      <div className="tear" />
      <div className="body-c">
        {details.map(([label, value]) => <div key={label}><small>{label}</small><b>{value}</b></div>)}
      </div>
      <div className="tear" />
      <div className="timeline" aria-label="Booking progress">
        {steps.map((s, i) => <div key={s} className={`${i <= ix ? "done" : ""} ${i === ix ? "cur" : ""} ${bad && i === ix ? "bad" : ""}`}>{s}</div>)}
      </div>
      {showHistory && (
        <>
          <div className="tear" />
          <ul className="hist">
            {[...(b.history || [])].reverse().slice(0, 4).map((h, i) => (
              <li key={i}><i /><div><b>{h.status}</b><small>{formatDateTime(h.at)}{h.note ? ` · ${h.note}` : ""}</small></div></li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}
