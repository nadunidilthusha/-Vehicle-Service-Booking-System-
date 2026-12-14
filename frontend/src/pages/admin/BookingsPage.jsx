// pages/admin/BookingsPage.jsx – list, search, filter and manage all bookings
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import useBookings from "../../hooks/useBookings";
import { updateBookingStatus, deleteBooking } from "../../api/bookingApi";
import { useToast } from "../../context/ToastContext";
import PageHeader from "../../components/admin/PageHeader";
import BookingFilters from "../../components/admin/BookingFilters";
import BookingsTable from "../../components/admin/BookingsTable";
import Pagination from "../../components/common/Pagination";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import EmptyState from "../../components/common/EmptyState";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import Icon from "../../components/common/Icon";
import { countByStatus } from "../../utils/bookingStats";
import { timeToMinutes } from "../../utils/formatDate";
import { exportBookingsCsv } from "../../utils/exportCsv";
import { PAGE_SIZE } from "../../utils/constants";

export default function BookingsPage() {
  const { bookings, loading, error } = useBookings();
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState(null); // { type: "reject" | "delete", booking }

  const tab = params.get("tab") || "All";
  const q = params.get("q") || "";
  const date = params.get("date") || "";

  const change = (patch) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v && v !== "All" ? next.set(k, v) : next.delete(k)));
    setParams(next, { replace: true });
    setPage(1);
  };

  const counts = useMemo(() => countByStatus(bookings), [bookings]);
  const list = useMemo(() => {
    const t = q.toLowerCase();
    return bookings
      .filter((b) => (tab === "All" || b.status === tab) && (!date || b.date === date) &&
        (!t || `${b.reference}${b.customerName}${b.phone}${b.vehicleNumber}${b.serviceType}`.toLowerCase().includes(t)))
      .sort((a, b) => b.date.localeCompare(a.date) || timeToMinutes(b.time) - timeToMinutes(a.time));
  }, [bookings, tab, q, date]);

  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const rows = list.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const run = async (fn, okMsg) => {
    try { await fn(); toast(okMsg); } catch (e) { toast(e.message || "Something went wrong", "err"); }
  };
  const approve = (b) => run(() => updateBookingStatus(b._id, "Approved", "Slot confirmed"), `Booking ${b.reference} approved`);
  const complete = (b) => run(() => updateBookingStatus(b._id, "Completed", "Service finished"), "Marked as completed");

  return (
    <>
      <PageHeader title="Booking management" subtitle="View, filter and manage every service booking.">
        <Button variant="ghost" icon={<Icon name="download" />} onClick={() => { exportBookingsCsv(list); toast(`Exported ${list.length} bookings`); }}>Export CSV</Button>
      </PageHeader>

      <section className="card rise">
        <BookingFilters tab={tab} q={q} date={date} counts={counts} onChange={change} onClear={() => { setParams({}, { replace: true }); setPage(1); }} />
        {loading ? <Loader /> : error ? <EmptyState icon="x" title="Could not load bookings" text={error} /> :
          rows.length ? (
            <BookingsTable rows={rows} onApprove={approve} onComplete={complete}
              onReject={(b) => setDialog({ type: "reject", booking: b })} onDelete={(b) => setDialog({ type: "delete", booking: b })} />
          ) : <EmptyState title="No bookings found" text="Try a different search, status or date." />}
        <Pagination page={current} pageSize={PAGE_SIZE} total={list.length} onChange={setPage} />
      </section>

      <ConfirmDialog open={dialog?.type === "reject"} withNote danger confirmLabel="Reject booking"
        title={`Reject booking ${dialog?.booking.reference}`} message="Add an optional note. It is saved in the booking history."
        onCancel={() => setDialog(null)}
        onConfirm={(note) => { const b = dialog.booking; setDialog(null); run(() => updateBookingStatus(b._id, "Rejected", note || "Rejected by admin"), "Booking rejected"); }} />
      <ConfirmDialog open={dialog?.type === "delete"} danger confirmLabel="Delete" title="Delete this booking?"
        message={<>Booking <b>{dialog?.booking.reference}</b> will be permanently removed. This cannot be undone.</>}
        onCancel={() => setDialog(null)}
        onConfirm={() => { const b = dialog.booking; setDialog(null); run(() => deleteBooking(b._id), "Booking deleted"); }} />
    </>
  );
}
