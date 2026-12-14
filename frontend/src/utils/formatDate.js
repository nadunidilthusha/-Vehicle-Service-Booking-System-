// utils/formatDate.js
export const isoDate = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const formatDate = (s, long = false) =>
  new Date(`${s}T00:00`).toLocaleDateString(
    "en-GB",
    long
      ? { weekday: "short", day: "numeric", month: "short", year: "numeric" }
      : { day: "numeric", month: "short" }
  );

export const formatDateTime = (s) =>
  new Date(s).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export const timeToMinutes = (t) => {
  let h = parseInt(t, 10);
  const m = Number(t.slice(3, 5));
  const pm = /PM/.test(t);
  if (pm && h !== 12) h += 12;
  if (!pm && h === 12) h = 0;
  return h * 60 + m;
};

export const initials = (name) =>
  name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
