// pages/customer/ConfirmationPage.jsx – "Booking received" with the ticket
import { useEffect, useMemo } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import BookingTicket from "../../components/customer/BookingTicket";
import { loadLastBooking } from "../../utils/lastBooking";

const COLORS = ["#16a34a", "#a3e635", "#0b6b32", "#facc15", "#86efac"];

export default function ConfirmationPage() {
  const { state } = useLocation();
  const booking = state?.booking || loadLastBooking();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const confetti = useMemo(() => Array.from({ length: 26 }, (_, i) => {
    const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 130;
    return { color: COLORS[i % COLORS.length], x: Math.cos(a) * d, y: Math.sin(a) * d - 20, r: Math.random() * 540 };
  }), []);

  if (!booking) return <Navigate to="/book" replace />;

  return (
    <div className="wrap">
      <div className="confirm">
        <div className="conf" aria-hidden="true">
          {confetti.map((c, i) => <i key={i} style={{ background: c.color, "--x": `${c.x}px`, "--y": `${c.y}px`, "--r": `${c.r}deg` }} />)}
        </div>
        <div className="top-c">
          <svg className="tick" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" /><path d="M30 52l14 14 27-30" /></svg>
          <h1>Booking received</h1>
          <p>Thanks, {booking.customerName.split(" ")[0]}. Keep your reference to track this booking.</p>
        </div>
        <BookingTicket booking={booking} />
        <div className="actions">
          <Link className="btn ghost" to={`/my-booking?ref=${encodeURIComponent(booking.reference)}`}>Edit booking</Link>
          <button className="btn ghost" onClick={() => window.print()}>Print confirmation</button>
          <Link className="btn primary" to="/book">Book another service</Link>
        </div>
      </div>
    </div>
  );
}
