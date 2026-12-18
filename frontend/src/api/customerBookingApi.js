// api/customerBookingApi.js – what a CUSTOMER can do with bookings (no login needed)
//   createBooking     POST /bookings                         (returns the new booking incl. reference)
//   lookupBooking     GET  /bookings/lookup?reference=&phone= (reference + phone must match)
//   updateMyBooking   PUT  /bookings/:id   { ...fields, verifyPhone }
//   cancelMyBooking   PUT  /bookings/:id/cancel { phone }
import api from "./axiosInstance";
import { USE_MOCK } from "../utils/constants";
import { readBookings, writeBookings, wait } from "./mockDb";

const notify = () => window.dispatchEvent(new Event("bookings:changed"));
const digits = (s) => String(s).replace(/\D/g, "").slice(-9);

function makeReference(date, list) {
  let ref;
  do {
    ref = `GL-${date.replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  } while (list.some((b) => b.reference === ref));
  return ref;
}

export async function createBooking(values) {
  if (USE_MOCK) {
    await wait(700);
    const list = readBookings();
    const now = new Date().toISOString();
    const booking = {
      _id: `b${Date.now()}`,
      reference: makeReference(values.date, list),
      ...values,
      status: "Pending",
      notes: "",
      createdAt: now,
      history: [{ status: "Pending", at: now, note: "Booking submitted online", by: "Customer" }],
    };
    writeBookings([...list, booking]);
    notify();
    return { ...booking };
  }
  const { data } = await api.post("/bookings", values);
  return data;
}

export async function lookupBooking(reference, phone) {
  if (USE_MOCK) {
    await wait(500);
    const b = readBookings().find(
      (x) => x.reference.toUpperCase() === reference.trim().toUpperCase() && digits(x.phone) === digits(phone)
    );
    if (!b) throw new Error("No booking matches these details. Check the reference and phone number.");
    return { ...b };
  }
  const { data } = await api.get("/bookings/lookup", { params: { reference: reference.trim(), phone: phone.trim() } });
  return data;
}

export async function updateMyBooking(id, phone, values) {
  if (USE_MOCK) {
    await wait(500);
    const list = readBookings();
    const b = list.find((x) => x._id === id);
    if (!b || digits(b.phone) !== digits(phone)) throw new Error("Booking not found");
    if (b.status !== "Pending" && b.status !== "Approved") throw new Error("This booking can no longer be edited.");
    const wasApproved = b.status === "Approved";
    Object.assign(b, values);
    if (wasApproved) b.status = "Pending"; // the team has to approve the new details again
    b.history = [...(b.history || []), {
      status: b.status, at: new Date().toISOString(), by: "Customer",
      note: wasApproved ? "Edited by customer – awaiting re-approval" : "Details updated by customer",
    }];
    writeBookings(list);
    notify();
    return { ...b };
  }
  const { data } = await api.put(`/bookings/${id}`, { ...values, verifyPhone: phone });
  return data;
}

export async function cancelMyBooking(id, phone) {
  if (USE_MOCK) {
    await wait(500);
    const list = readBookings();
    const b = list.find((x) => x._id === id);
    if (!b || digits(b.phone) !== digits(phone)) throw new Error("Booking not found");
    b.status = "Cancelled";
    b.history = [...(b.history || []), { status: "Cancelled", at: new Date().toISOString(), note: "Cancelled by customer", by: "Customer" }];
    writeBookings(list);
    notify();
    return { ...b };
  }
  const { data } = await api.put(`/bookings/${id}/cancel`, { phone });
  return data;
}
