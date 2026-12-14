// api/siteApi.js – website settings edited in the admin panel
// GET /site-settings · PUT /site-settings
import api from "./axiosInstance";
import { USE_MOCK, DEFAULT_SITE } from "../utils/constants";
import { readSite, writeSite, clearSite, wait } from "./mockDb";

export async function getSiteSettings() {
  if (USE_MOCK) { await wait(150); return readSite(); }
  const { data } = await api.get("/site-settings");
  return { ...DEFAULT_SITE, ...data };
}

export async function saveSiteSettings(settings) {
  if (USE_MOCK) { await wait(200); writeSite(settings); return settings; }
  const { data } = await api.put("/site-settings", settings);
  return { ...DEFAULT_SITE, ...data };
}

export async function resetSiteSettings() {
  if (USE_MOCK) { await wait(150); clearSite(); return { ...DEFAULT_SITE }; }
  const { data } = await api.put("/site-settings", DEFAULT_SITE);
  return { ...DEFAULT_SITE, ...data };
}
