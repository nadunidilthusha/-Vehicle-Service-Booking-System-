// utils/constants.js
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
// While the backend is not ready, the app runs on mock data stored in the browser.
// Set VITE_USE_MOCK=false in .env to use the real API.
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

// links between the two apps (set in .env.customer / .env.admin when they run on different URLs)
export const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || "/admin/login";
export const CUSTOMER_URL = import.meta.env.VITE_CUSTOMER_URL || "/";

export const TOKEN_KEY = "gl_admin_token";
export const PAGE_SIZE = 8;

export const STATUSES = ["Pending", "Approved", "Completed", "Rejected", "Cancelled"];

export const TIME_SLOTS = [
  "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
];

export const DEFAULT_SITE = {
  brandA: "Green",
  brandB: "Lane",
  heroTitle: "Keep Your Vehicle in",
  heroAccent: "Top Condition",
  heroSub: "Book your vehicle service easily and get the best care for your car.",
  heroBtn: "Book a Service",
  heroImage: "",
  phone: "+94 11 234 5678",
  email: "care@greenlane.example",
  address: "42 Service Road, Colombo 05",
  hours: "Mon–Sat, 8 AM – 6 PM",
  annOn: false,
  annText: "Festive offer: 10% off full service this month!",
};

export const HERO_DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1771340012378-3c86cb649193?auto=format&fit=crop&w=1400&q=70";

export const HERO_GALLERY = [
  "1771340012378-3c86cb649193",
  "1625047509248-ec889cbff17f",
  "1727893119356-1702fe921cf9",
  "1727893304219-063d142ce6f3",
].map((id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=70`);

// ---- photos used on the customer website (free Unsplash photos) ----
const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const PHOTOS = {
  hero: U("1771340012378-3c86cb649193", 2000),
  workshop: U("1727893119356-1702fe921cf9", 900),
  banner: U("1727893304219-063d142ce6f3", 1400),
  booking: U("1492144534655-ae79c964c9d7", 700),
};

// photo for each kind of service (the key is the icon name, see serviceIcon in Icon.jsx)
export const SERVICE_PHOTOS = {
  drop: U("1771340742493-52fbd5476ccb", 700),
  wrench: U("1615906655593-ad0386982a0f", 700),
  brake: U("1775590766345-c117265f0c1b", 700),
  tyre: U("1767681092416-bccf9410bda4", 700),
  battery: U("1771340012378-3c86cb649193", 700),
  snow: U("1498887960847-2a5e46312788", 700),
};

export const LAST_BOOKING_KEY = "gl_last_booking";
