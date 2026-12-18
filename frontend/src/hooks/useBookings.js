// hooks/useBookings.js – loads all bookings and reloads when something changes
import { useCallback, useEffect, useState } from "react";
import { getBookings } from "../api/bookingApi";

export default function useBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setError("");
      setBookings(await getBookings());
    } catch (e) {
      setError(e.message || "Could not load bookings");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    window.addEventListener("bookings:changed", load);
    return () => window.removeEventListener("bookings:changed", load);
  }, [load]);

  return { bookings, loading, error, reload: load };
}
