// hooks/useServices.js – loads service categories
import { useCallback, useEffect, useState } from "react";
import { getServices } from "../api/serviceApi";

export default function useServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setError("");
      setServices(await getServices());
    } catch (e) {
      setError(e.message || "Could not load services");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return { services, loading, error, reload: load };
}
