// pages/customer/BookingPage.jsx – the customer fills in the booking form
import { Fragment, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import BookingForm from "../../components/customer/BookingForm";
import Photo from "../../components/customer/Photo";
import useBookingForm from "../../hooks/useBookingForm";
import useServices from "../../hooks/useServices";
import { createBooking } from "../../api/customerBookingApi";
import { useToast } from "../../context/ToastContext";
import { saveLastBooking } from "../../utils/lastBooking";
import { formatDate } from "../../utils/formatDate";
import { PHOTOS } from "../../utils/constants";

export default function BookingPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { services } = useServices();
  const [submitting, setSubmitting] = useState(false);
  const form = useBookingForm({ customerName: "", phone: "", vehicleNumber: "", serviceType: params.get("service") || "", date: "", time: "" });
  const { values } = form;

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const submit = async () => {
    if (!form.validate()) return;
    setSubmitting(true);
    try {
      const booking = await createBooking(form.clean());
      saveLastBooking(booking);
      navigate("/confirmation", { state: { booking } });
    } catch (e) {
      toast(e.message || "Could not submit your booking. Please try again.", "err");
      setSubmitting(false);
    }
  };

  const summary = [
    ["Name", values.customerName], ["Vehicle", values.vehicleNumber.toUpperCase()], ["Service", values.serviceType],
    ["Date", values.date ? formatDate(values.date, true) : ""], ["Time", values.time],
  ];

  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <h1>Book a vehicle service</h1>
          <p>Fill in the details below. Fields marked * are required.</p>
          <div className="progress" aria-hidden="true">
            <span className="on"><b>1</b>Your details</span>
            <span className={values.serviceType ? "on" : ""}><b>2</b>Service</span>
            <span className={values.date && values.time ? "on" : ""}><b>3</b>Date and time</span>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="book">
          <BookingForm {...form} services={services} onChange={form.change} onSubmit={submit} submitting={submitting} />
          <aside className="aside" aria-live="polite">
            <div className="art" data-ph="book"><Photo src={PHOTOS.booking} /></div>
            <h3>Your booking</h3>
            <dl className="sum">
              {summary.map(([label, value]) => <Fragment key={label}><dt>{label}</dt><dd>{value || "–"}</dd></Fragment>)}
            </dl>
            <p className="note">Our team reviews your request. You'll see its status on the confirmation page.</p>
          </aside>
        </div>
      </div>
    </>
  );
}
