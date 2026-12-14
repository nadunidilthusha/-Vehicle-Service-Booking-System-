// pages/customer/MyBookingPage.jsx – a customer finds their booking, then edits or cancels it
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import BookingTicket from "../../components/customer/BookingTicket";
import BookingForm from "../../components/customer/BookingForm";
import IconField from "../../components/customer/IconField";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import useBookingForm from "../../hooks/useBookingForm";
import useServices from "../../hooks/useServices";
import { lookupBooking, updateMyBooking, cancelMyBooking } from "../../api/customerBookingApi";
import { useToast } from "../../context/ToastContext";
import { loadLastBooking, saveLastBooking } from "../../utils/lastBooking";

/* ---------- step 1: find the booking ---------- */
function LookupForm({ initialRef, onFound }) {
  const toast = useToast();
  const [ref, setRef] = useState(initialRef);
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!ref.trim()) errs.ref = "Enter your booking reference.";
    if (!/^[+]?[0-9\s-]{9,15}$/.test(phone.trim())) errs.phone = "Enter the phone number you booked with.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    try { onFound(await lookupBooking(ref, phone), phone); }
    catch (err) { setErrors({ ref: err.message }); toast(err.message, "err"); setLoading(false); }
  };

  return (
    <div className="lk">
      <h2>Find your booking</h2>
      <p>Enter the reference from your confirmation page and the phone number you booked with.</p>
      <form onSubmit={submit} noValidate>
        <IconField label="Booking reference *" id="ref" icon="tag" value={ref} onChange={(e) => { setRef(e.target.value); setErrors({}); }} error={errors.ref} placeholder="e.g. GL-20261204-K7P2" style={{ textTransform: "uppercase" }} />
        <IconField label="Contact number *" id="lookup-phone" icon="phone" type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setErrors({}); }} error={errors.phone} placeholder="e.g. 0771234567" />
        <button className="btn primary" type="submit" disabled={loading} style={{ width: "100%" }}>{loading ? <><span className="spin" />Searching…</> : "Find my booking"}</button>
      </form>
    </div>
  );
}

/* ---------- step 3: edit form ---------- */
function EditBooking({ booking, services, saving, onSave, onDiscard }) {
  const form = useBookingForm({
    customerName: booking.customerName, phone: booking.phone, vehicleNumber: booking.vehicleNumber,
    serviceType: booking.serviceType, date: booking.date, time: booking.time,
  });
  const submit = () => { if (form.validate()) onSave(form.clean()); };

  return (
    <div className="ed">
      <h2>Edit your booking</h2>
      <p>Update the details below, then save your changes.</p>
      <BookingForm {...form} services={services} onChange={form.change} onSubmit={submit}>
        <div className="fa">
          <button type="button" className="btn ghost" onClick={onDiscard}>Discard changes</button>
          <button type="submit" className="btn primary" disabled={saving}>{saving ? <><span className="spin" />Saving…</> : "Save changes"}</button>
        </div>
      </BookingForm>
    </div>
  );
}

/* ---------- the page ---------- */
export default function MyBookingPage() {
  const [params] = useSearchParams();
  const toast = useToast();
  const { services } = useServices();
  const [booking, setBooking] = useState(null);
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState("view");
  const [saving, setSaving] = useState(false);
  const [askCancel, setAskCancel] = useState(false);
  const ref = params.get("ref") || "";

  // coming from the confirmation page: open the booking made in this session straight away
  useEffect(() => {
    const last = loadLastBooking();
    if (ref && last && last.reference === ref) { setBooking(last); setPhone(last.phone); }
  }, [ref]);
  useEffect(() => { window.scrollTo(0, 0); }, [mode, booking?._id]);

  const update = (b) => { setBooking(b); saveLastBooking(b); };
  const canEdit = booking && (booking.status === "Pending" || booking.status === "Approved");

  const save = async (values) => {
    const changed = Object.keys(values).some((k) => values[k] !== booking[k]);
    if (!changed) { toast("No changes to save"); setMode("view"); return; }
    setSaving(true);
    try { update(await updateMyBooking(booking._id, phone, values)); toast("Booking updated"); setMode("view"); }
    catch (e) { toast(e.message || "Could not save your changes", "err"); }
    finally { setSaving(false); }
  };
  const cancel = async () => {
    setAskCancel(false);
    try { update(await cancelMyBooking(booking._id, phone)); toast("Booking cancelled"); }
    catch (e) { toast(e.message || "Could not cancel the booking", "err"); }
  };

  return (
    <>
      <div className="page-hero"><div className="wrap"><h1>Manage my booking</h1><p>Find your booking to view its status, change the details or cancel it.</p></div></div>
      <div className="wrap">
        <div className="mb">
          {!booking && <LookupForm initialRef={ref} onFound={(b, p) => { setBooking(b); setPhone(p); setMode("view"); }} />}

          {booking && mode === "edit" && (
            <EditBooking booking={booking} services={services} saving={saving} onSave={save} onDiscard={() => setMode("view")} />
          )}

          {booking && mode === "view" && (
            <>
              <BookingTicket booking={booking} showHistory />
              {canEdit ? (
                <div className={`notice ${booking.status === "Approved" ? "warn" : ""}`}>
                  {booking.status === "Approved"
                    ? <>This booking is already approved. If you change it, it goes back to <b>Pending</b> and our team will confirm the new details.</>
                    : "You can edit this booking until our team approves it."}
                </div>
              ) : (
                <div className="notice warn">This booking is <b>{booking.status.toLowerCase()}</b> and can no longer be edited. Please make a new booking if you need another service.</div>
              )}
              <div className="row-a">
                {canEdit && <button className="btn primary" onClick={() => setMode("edit")}>Edit booking</button>}
                {canEdit && <button className="btn danger" onClick={() => setAskCancel(true)}>Cancel booking</button>}
                <button className="btn ghost" onClick={() => window.print()}>Print</button>
                <button className="btn ghost" onClick={() => { setBooking(null); setPhone(""); }}>Find another booking</button>
              </div>
            </>
          )}
        </div>
      </div>

      <ConfirmDialog open={askCancel} danger confirmLabel="Yes, cancel it" title="Cancel this booking?"
        message={<>Booking <b>{booking?.reference}</b> will be cancelled. You can make a new booking at any time.</>}
        onCancel={() => setAskCancel(false)} onConfirm={cancel} />
    </>
  );
}
