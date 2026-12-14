// api/bookingApi.js – bookings CRUD + status
// GET /bookings · GET /bookings/:id · PUT /bookings/:id/status · DELETE /bookings/:id
import api from "./axiosInstance";
import { USE_MOCK } from "../utils/constants";
import { readBookings, writeBookings, wait } from "./mockDb";

// tells every screen to reload its booking list
const notify = () => window.dispatchEvent(new Event("bookings:changed"));

export async function getBookings() {
  if (USE_MOCK) { await wait(); return [...readBookings()]; }
  const { data } = await api.get("/bookings");
  return data;
}

export async function getBooking(id) {
  if (USE_MOCK) {
    await wait(150);
    const b = readBookings().find((x) => x._id === id);
    if (!b) throw new Error("Booking not found");
    return { ...b };
  }
  const { data } = await api.get(`/bookings/${id}`);
  return data;
}

export async function updateBookingStatus(id, status, note = "") {
  if (USE_MOCK) {
    await wait(150);
    const list = readBookings();
    const b = list.find((x) => x._id === id);
    if (!b) throw new Error("Booking not found");
    b.status = status;
    b.history = [...(b.history || []), { status, at: new Date().toISOString(), note, by: "Admin" }];
    writeBookings(list);
    notify();
    return { ...b };
  }
  const { data } = await api.put(`/bookings/${id}/status`, { status, note });
  notify();
  return data;
}

export async function deleteBooking(id) {
  if (USE_MOCK) {
    await wait(150);
    writeBookings(readBookings().filter((x) => x._id !== id));
    notify();
    return;
  }
  await api.delete(`/bookings/${id}`);
  notify();
}
