// components/customer/BookingForm.jsx – the booking form (used for a new booking and for editing one)
import IconField from "./IconField";
import TimeSlotPicker from "./TimeSlotPicker";
import { isoDate } from "../../utils/formatDate";

export default function BookingForm({ values, errors, services, onChange, onSubmit, submitting = false, submitLabel = "Submit booking", children }) {
  const set = (k) => (e) => onChange({ [k]: e.target.value });
  // keep a saved service in the list even if the admin removed it later
  const names = services.map((s) => s.name);
  if (values.serviceType && !names.includes(values.serviceType)) names.push(values.serviceType);

  return (
    <form className="card" noValidate onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <div className="grid2">
        <IconField label="Full name *" id="customerName" icon="user" value={values.customerName} onChange={set("customerName")} error={errors.customerName} placeholder="e.g. Nimal Perera" autoComplete="name" />
        <IconField label="Contact number *" id="phone" icon="phone" type="tel" inputMode="tel" value={values.phone} onChange={set("phone")} error={errors.phone} placeholder="e.g. 0771234567" autoComplete="tel" />
      </div>
      <div className="grid2">
        <IconField label="Vehicle number *" id="vehicleNumber" icon="car" value={values.vehicleNumber} onChange={set("vehicleNumber")} error={errors.vehicleNumber} placeholder="e.g. CAB-4821" style={{ textTransform: "uppercase" }} />
        <IconField label="Service type *" id="serviceType" icon="wrench" error={errors.serviceType}>
          <select id="serviceType" value={values.serviceType} onChange={set("serviceType")}>
            <option value="">Select a service</option>
            {names.map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </IconField>
      </div>
      <IconField label="Preferred date *" id="date" icon="cal" type="date" min={isoDate(new Date())} value={values.date} onChange={set("date")} error={errors.date} hint="We're closed on Sundays." />
      <TimeSlotPicker date={values.date} value={values.time} onChange={(time) => onChange({ time })} error={errors.time} />
      {children || (
        <button className="btn primary" type="submit" disabled={submitting} style={{ width: "100%" }}>
          {submitting ? <><span className="spin" />Submitting…</> : submitLabel}
        </button>
      )}
    </form>
  );
}
