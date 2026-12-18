// context/SiteContext.jsx – website settings (brand, hero text, contact details, announcement bar)
// The customer pages will read these too, so the admin can edit the website.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getSiteSettings, saveSiteSettings, resetSiteSettings } from "../api/siteApi";
import { DEFAULT_SITE } from "../utils/constants";

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [site, setSite] = useState(DEFAULT_SITE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSiteSettings().then(setSite).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const saveSite = useCallback(async (next) => setSite(await saveSiteSettings(next)), []);
  const resetSite = useCallback(async () => setSite(await resetSiteSettings()), []);

  const value = useMemo(() => ({ site, loading, saveSite, resetSite }), [site, loading, saveSite, resetSite]);
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside <SiteProvider>");
  return ctx;
}
