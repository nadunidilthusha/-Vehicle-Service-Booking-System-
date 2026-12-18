// pages/admin/DashboardPage.jsx – stat cards, chart, status donut, recent bookings, today's appointments
// The page shrinks automatically on small screens so everything fits in one screen.
import { useRef } from "react";
import { Link } from "react-router-dom";
import useBookings from "../../hooks/useBookings";
import useFitToScreen from "../../hooks/useFitToScreen";
import PageHeader from "../../components/admin/PageHeader";
import StatCard from "../../components/admin/StatCard";
import BookingsChart from "../../components/admin/BookingsChart";
import StatusDonut from "../../components/admin/StatusDonut";
import BookingsTable from "../../components/admin/BookingsTable";
import StatusChip from "../../components/common/StatusChip";
import EmptyState from "../../components/common/EmptyState";
import Loader from "../../components/common/Loader";
import Icon from "../../components/common/Icon";
import { countByStatus, weekDelta } from "../../utils/bookingStats";
import { isoDate, timeToMinutes } from "../../utils/formatDate";

export default function DashboardPage() {
  const { bookings, loading, error } = useBookings();
  const outer = useRef(null);
  const inner = useRef(null);
  useFitToScreen(outer, inner, [loading, error, bookings.length]);

  if (loading) return <Loader />;
  if (error) return <EmptyState icon="x" title="Could not load the dashboard" text={error} />;

  const c = countByStatus(bookings);
  const delta = weekDelta(bookings);
  const finished = c.Completed + c.Rejected;
  const rate = finished ? Math.round((c.Completed / finished) * 100) : 0;
  const today = isoDate(new Date());
  const recent = [...bookings].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
  const todays = bookings
    .filter((b) => b.date === today && b.status !== "Rejected")
    .sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time));

  return (
    <div className="fit" ref={outer}>
      <div className="fit-in" ref={inner}>
        <div className="dash">
          <PageHeader title="Dashboard">
            <Link className="btn g" to="/admin/services"><Icon name="wrench" />Manage services</Link>
            <Link className="btn p" to="/admin/bookings?tab=Pending"><Icon name="list" />Review pending</Link>
          </PageHeader>

          <div className="stats">
            <StatCard icon="users" label="Total bookings" value={c.All} hint={`${delta >= 0 ? "+" : ""}${delta} vs previous week`} tone="c1" delay={0} />
            <StatCard icon="clock" label="Pending bookings" value={c.Pending} hint="Waiting for your review" tone="c2" delay={60} />
            <StatCard icon="check" label="Approved bookings" value={c.Approved} hint="Confirmed appointments" tone="c3" delay={120} />
            <StatCard icon="wrench" label="Completed services" value={c.Completed} hint={`${rate}% completion rate`} tone="c4" delay={180} />
          </div>

          <div className="row2">
            <BookingsChart bookings={bookings} />
            <StatusDonut counts={c} />
          </div>

          <div className="row3">
            <section className="card rise" style={{ animationDelay: ".3s" }}>
              <div className="ch"><h3>Recent bookings</h3><Link className="lnk" to="/admin/bookings">View all →</Link></div>
              <BookingsTable rows={recent} compact />
            </section>
            <section className="card rise" style={{ animationDelay: ".36s" }}>
              <div className="ch"><h3>Today's appointments</h3><span className="chip approved">{todays.length} today</span></div>
              <div className="cb scroll">
                {todays.length ? todays.map((b) => (
                  <Link key={b._id} className="ti" to={`/admin/bookings/${b._id}`}>
                    <span className="tm">{b.time}</span>
                    <div><b>{b.customerName}</b><small>{b.vehicleNumber} · {b.serviceType}</small></div>
                    <StatusChip status={b.status} />
                  </Link>
                )) : <EmptyState icon="cal" title="No appointments today" text="Approved and pending bookings for today will show here." />}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
