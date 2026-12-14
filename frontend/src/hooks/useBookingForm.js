// hooks/useBookingForm.js – form state + validation shared by the booking page and the edit-booking form
import { useState } from "react";
import { validateBooking } from "../utils/validators";

export default function useBookingForm(initial) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  const change = (patch) => {
    const next = { ...patch };
    const clear = {};
    Object.keys(patch).forEach((k) => (clear[k] = ""));
    if (patch.date !== undefined) {
      next.time = ""; // time slots depend on the date
      clear.time = "";
      if (patch.date && new Date(`${patch.date}T00:00`).getDay() === 0) {
        next.date = "";
        clear.date = "We're closed on Sundays. Please choose another day.";
      }
    }
    setValues((v) => ({ ...v, ...next }));
    setErrors((e) => ({ ...e, ...clear }));
  };

  const validate = () => {
    const errs = validateBooking(values);
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // values ready to send to the API
  const clean = () => ({
    customerName: values.customerName.trim(),
    phone: values.phone.trim(),
    vehicleNumber: values.vehicleNumber.trim().toUpperCase(),
    serviceType: values.serviceType,
    date: values.date,
    time: values.time,
  });

  return { values, errors, change, validate, clean };
}
