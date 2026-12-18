# Vehicle Service Booking System – Backend

Node.js + Express + MongoDB (Mongoose) REST API with JWT login and bcrypt password hashing.
It serves both the **customer website** and the **admin panel** of the React frontend.

## 1. Requirements

- Node.js 18.17 or newer
- MongoDB: a local MongoDB **or** a free MongoDB Atlas cluster

## 2. Setup

```bash
cd backend
npm install
cp .env.example .env        # Windows: copy .env.example .env
```

Open `.env` and set at least:

- `MONGODB_URI` – your local or Atlas connection string
- `JWT_SECRET` – a long random text (`node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`)

## 3. Run

```bash
npm run dev      # development (restarts when a file changes)
npm start        # production
```

The API runs on `http://localhost:5000/api`. On the first start it creates:

- the admin account from `ADMIN_USERNAME` / `ADMIN_PASSWORD` (default `admin` / `admin123` – change it!)
- the 6 default service categories

Optional extras:

```bash
npm run seed:demo   # adds about 40 sample bookings (only when there are no bookings yet)
npm run smoke       # tests the whole API end to end (start the API first)
```

## 4. Connect the frontend

In the frontend `.env`:

```
VITE_API_URL=http://localhost:5000/api
VITE_USE_MOCK=false
```

Restart the frontend. Make sure the addresses of the customer site and the admin site are in `CLIENT_URLS`
in the backend `.env` (default: `http://localhost:5173` and `http://localhost:5174`).

## 5. API reference

All answers are JSON. Errors look like `{ "message": "...", "errors": { "field": "..." } }`.
Admin routes need the header `Authorization: Bearer <token>`.

### Auth
| Method | Route | Who | Body / answer |
|---|---|---|---|
| POST | `/api/auth/login` | public | `{username, password}` -> `{token, user}` |
| GET | `/api/auth/me` | admin | `{user}` |
| PUT | `/api/auth/password` | admin | `{currentPassword, newPassword}` |

### Bookings
| Method | Route | Who | Notes |
|---|---|---|---|
| POST | `/api/bookings` | public | create a booking -> booking with `reference` (201) |
| GET | `/api/bookings/lookup?reference=&phone=` | public | find a booking (reference + phone must match) |
| PUT | `/api/bookings/:id` | public | customer edit `{...fields, verifyPhone}`; Approved goes back to Pending |
| PUT | `/api/bookings/:id/cancel` | public | `{phone}` -> status `Cancelled` |
| GET | `/api/bookings` | admin | list (optional `?status=&date=&q=`) |
| GET | `/api/bookings/:id` | admin | one booking |
| PUT | `/api/bookings/:id/status` | admin | `{status, note}` |
| DELETE | `/api/bookings/:id` | admin | delete |

### Service categories
| Method | Route | Who |
|---|---|---|
| GET | `/api/services` | public |
| POST | `/api/services` | admin |
| PUT | `/api/services/:id` | admin (a new name is copied to the old bookings) |
| DELETE | `/api/services/:id` | admin |

### Website settings (text, photo, contact details of the customer site)
| Method | Route | Who |
|---|---|---|
| GET | `/api/site-settings` | public |
| PUT | `/api/site-settings` | admin |

### Other
`GET /api/health` – shows whether the API and the database are running.

## 6. Booking rules the server enforces

- Statuses: `Pending`, `Approved`, `Completed`, `Rejected`, `Cancelled`
- No Sundays, no past dates, no past time slots today (using `BUSINESS_TIMEZONE`)
- The service must exist in the service categories
- One time slot holds `SLOT_CAPACITY` active bookings (default 3, `0` = unlimited)
- Customers can only edit or cancel `Pending` / `Approved` bookings, and only with the right phone number
- Every change is saved in the booking `history`

## 7. Security that is already included

- Passwords are hashed with bcrypt (never stored or returned as plain text)
- JWT login for all admin routes
- Rate limits (login: 10 tries per 15 minutes; public booking actions are limited too)
- Helmet security headers and CORS limited to `CLIENT_URLS`
- Input validation on every route and clean error messages

## 8. Deploying (for example Render / Railway)

1. Use MongoDB Atlas and put its connection string in `MONGODB_URI`.
2. Set `NODE_ENV=production`, a strong `JWT_SECRET`, `CLIENT_URLS` (your real website addresses), `TRUST_PROXY=1`, and a new `ADMIN_PASSWORD`.
3. Build command: `npm install` – Start command: `npm start`.
4. Put the live API address in the frontend: `VITE_API_URL=https://your-api.example.com/api`.

## Folder structure

```
backend/
├── config/        env, database connection, default data, first-start setup
├── controllers/   the logic of each route
├── middleware/    login check, rate limits, error handling
├── models/        MongoDB models (User, Booking, ServiceCategory, SiteSettings)
├── routes/        route files
├── scripts/       seed and smoke test
├── utils/         validators, time helpers, small helpers
├── app.js         Express app
└── server.js      starts the server
```
