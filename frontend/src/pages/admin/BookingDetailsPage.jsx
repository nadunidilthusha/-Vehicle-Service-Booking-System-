// pages/admin/BookingDetailsPage.jsx – full details of one booking + update its status
import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getBooking, updateBookingStatus, deleteBooking } from "../../api/bookingApi";
import { useToast } from "../../context/ToastContext";
import PageHeader from "../../components/admin/PageHeader";
import StatusChip from "../../components/common/StatusChip";
import { StatusSteps } from "../../components/admin/StatusTimeline";
import StatusTimeline from "../../components/admin/StatusTimeline";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import EmptyState from "../../components/common/EmptyState";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import Icon from "../../components/common/Icon";
import { STATUSES } from "../../utils/constants";
import { formatDate, formatDateTime } from "../../utils/formatDate";

function InfoRow({ icon, label, children }) {
  return (
    <div className="ir">
      <span className="ii"><Icon name={icon} /></span>
      <div><small>{label}</small><b>{children}</b></div>
    </div>
  );
}

export default function BookingDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [b, setB] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("Pending");
  const [note, setNote] = useState("");
  const [dialog, setDialog] = useState(null); // "reject" | "delete"

  const load = useCallback(async () => {
    try { const data = await getBooking(id); setB(data); setStatus(data.status); }
    catch { setB(null); }
    finally { setLoading(false); }
  }, [id]);
  useEffect(() => { load(); }, [load]);

  if (loading) return <Loader />;
  if (!b) {
    return (
      <>
        <PageHeader title="Booking not found" subtitle="This booking may have been deleted." />
        <div className="card"><EmptyState title="Booking not found"><Link className="btn p" style={{ marginTop: 14 }} to="/admin/bookings">Go to bookings</Link></EmptyState></div>
      </>
    );
  }

  const change = async (s, n = "", msg) => {
    try { setB(await updateBookingStatus(b._id, s, n || `Status changed to ${s}`)); setStatus(s); setNote(""); toast(msg || `Status updated to ${s}`); }
    catch (e) { toast(e.message || "Could not update", "err"); }
  };
  const quick = (s) => (s === "Rejected" ? setDialog("reject") : change(s));
  const save = () => {
    if (status === b.status && !note.trim()) return toast("Status is unchanged", "err");
    if (status === "Rejected" && status !== b.status && !note.trim()) return setDialog("reject");
    change(status, note.trim());
  };

  return (
    <>
      <PageHeader title="Booking details" subtitle={<Link className="lnk" to="/admin/bookings">← Back to all bookings</Link>}>
        <Button variant="ghost" icon={<Icon name="print" />} onClick={() => window.print()}>Print</Button>
      </PageHeader>

      <div className="dg">
        <div className="col">
          <section className="card hero rise">
            <div><small>Booking reference</small><h2>{b.reference}</h2><small>Created {formatDateTime(b.createdAt)}</small></div>
            <StatusChip status={b.status} />
          </section>
          <section className="card rise" style={{ animationDelay: ".08s" }}>
            <div className="ch"><h3>Customer information</h3></div>
            <div className="cb ig">
              <InfoRow icon="user" label="Full name">{b.customerName}</InfoRow>
              <InfoRow icon="phone" label="Contact number"><a href={`tel:${b.phone}`}>{b.phone}</a></InfoRow>
            </div>
          </section>
          <section className="card rise" style={{ animationDelay: ".14s" }}>
            <div className="ch"><h3>Vehicle &amp; service</h3></div>
            <div className="cb ig">
              <InfoRow icon="car" label="Vehicle number">{b.vehicleNumber}</InfoRow>
              <InfoRow icon="wrench" label="Selected service">{b.serviceType}</InfoRow>
            </div>
          </section>
          <section className="card rise" style={{ animationDelay: ".2s" }}>
            <div className="ch"><h3>Appointment</h3></div>
            <div className="cb ig">
              <InfoRow icon="cal" label="Date">{formatDate(b.date, true)}</InfoRow>
              <InfoRow icon="clock" label="Time">{b.time}</InfoRow>
              {b.notes && <div className="nt"><Icon name="note" /><span><small>Customer note</small>{b.notes}</span></div>}
            </div>
          </section>
        </div>

        <div className="col">
          <section className="card rise" style={{ animationDelay: ".1s" }}>
            <div className="ch"><h3>Update booking status</h3></div>
            <div className="cb">
              <StatusSteps status={b.status} />
              <div className="qa">
                {b.status === "Pending" && <><Button icon={<Icon name="check" />} onClick={() => quick("Approved")}>Approve</Button><Button variant="danger" icon={<Icon name="x" />} onClick={() => quick("Rejected")}>Reject</Button></>}
                {b.status === "Approved" && <><Button icon={<Icon name="wrench" />} onClick={() => quick("Completed")}>Mark completed</Button><Button variant="danger" icon={<Icon name="x" />} onClick={() => quick("Rejected")}>Reject</Button></>}
                {(b.status === "Completed" || b.status === "Rejected" || b.status === "Cancelled") && <Button variant="ghost" onClick={() => quick("Pending")}>Reopen as pending</Button>}
              </div>
              <div className="fld"><label htmlFor="bd-status">Set status</label>
                <select id="bd-status" value={status} onChange={(e) => setStatus(e.target.value)}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
              </div>
              <div className="fld"><label htmlFor="bd-note">Note (optional)</label>
                <textarea id="bd-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a note for the history…" />
              </div>
              <Button style={{ width: "100%" }} onClick={save}>Update status</Button>
            </div>
          </section>
          <section className="card rise" style={{ animationDelay: ".18s" }}>
            <div className="ch"><h3>Activity history</h3></div>
            <div className="cb"><StatusTimeline history={b.history} /></div>
          </section>
          <section className="card rise" style={{ animationDelay: ".24s" }}>
            <div className="cb dz">
              <div><b>Delete this booking</b><small>Permanently removes it from the system.</small></div>
              <Button variant="danger" icon={<Icon name="trash" />} onClick={() => setDialog("delete")}>Delete</Button>
            </div>
          </section>
        </div>
      </div>

      <ConfirmDialog open={dialog === "reject"} withNote danger confirmLabel="Reject booking" title={`Reject booking ${b.reference}`}
        message="Add an optional note. It is saved in the booking history." onCancel={() => setDialog(null)}
        onConfirm={(n) => { setDialog(null); change("Rejected", n || "Rejected by admin", "Booking rejected"); }} />
      <ConfirmDialog open={dialog === "delete"} danger confirmLabel="Delete" title="Delete this booking?"
        message={<>Booking <b>{b.reference}</b> will be permanently removed.</>} onCancel={() => setDialog(null)}
        onConfirm={async () => { setDialog(null); await deleteBooking(b._id); toast("Booking deleted"); navigate("/admin/bookings"); }} />
    </>
  );
}
