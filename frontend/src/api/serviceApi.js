// api/serviceApi.js – service categories
// GET /services · POST /services · PUT /services/:id · DELETE /services/:id
// (your document lists GET and POST; add PUT and DELETE in the backend for edit/delete)
import api from "./axiosInstance";
import { USE_MOCK } from "../utils/constants";
import { readServices, writeServices, readBookings, writeBookings, wait } from "./mockDb";

export async function getServices() {
  if (USE_MOCK) { await wait(); return [...readServices()]; }
  const { data } = await api.get("/services");
  return data;
}

export async function createService(body) {
  if (USE_MOCK) {
    await wait(150);
    const item = { _id: `s${Date.now()}`, ...body };
    writeServices([...readServices(), item]);
    return item;
  }
  const { data } = await api.post("/services", body);
  return data;
}

export async function updateService(id, body) {
  if (USE_MOCK) {
    await wait(150);
    const list = readServices();
    const s = list.find((x) => x._id === id);
    if (!s) throw new Error("Category not found");
    if (s.name !== body.name) { // keep bookings in sync with the new name
      const bk = readBookings();
      bk.forEach((b) => { if (b.serviceType === s.name) b.serviceType = body.name; });
      writeBookings(bk);
    }
    Object.assign(s, body);
    writeServices(list);
    return { ...s };
  }
  const { data } = await api.put(`/services/${id}`, body);
  return data;
}

export async function deleteService(id) {
  if (USE_MOCK) {
    await wait(150);
    writeServices(readServices().filter((x) => x._id !== id));
    return;
  }
  await api.delete(`/services/${id}`);
}
