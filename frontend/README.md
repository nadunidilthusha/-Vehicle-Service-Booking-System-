# Vehicle Service Booking System – Frontend

React + Vite + React Router + Axios. Contains the **complete customer website** and the **complete admin site**.

## Run the customer site and the admin panel on two URLs

```bash
npm install
npm run dev:customer   # customer website  -> http://localhost:5173/
npm run dev:admin      # admin panel       -> http://localhost:5174/admin/login
npm run dev:both       # both at once in one terminal
```

`npm run dev` still runs everything together on one URL (http://localhost:5173/ and /admin/login).
`npm run build` makes two separate sites: `dist/customer` and `dist/admin` (deploy them as two projects).

Note: while `VITE_USE_MOCK=true` each URL keeps its own fake data (browsers do not share storage between two ports). Use `npm run dev` to see customer + admin share fake data. With the real backend (`VITE_USE_MOCK=false`) both URLs use the same data.

## Setup

```bash
cd frontend
npm install
cp .env.example .env      # on Windows: copy .env.example .env
npm run dev
```

Customer website: http://localhost:5173/
Admin panel: http://localhost:5173/admin/login

Demo login (while `VITE_USE_MOCK=true`): **admin / admin123**

## Mock data vs real API

- `VITE_USE_MOCK=true` – the app uses fake data saved in the browser, so you can use every admin page without a backend.
- `VITE_USE_MOCK=false` – the app calls your Express API at `VITE_API_URL`.

### API the frontend expects

| Action | Request | Response |
|---|---|---|
| Login | `POST /auth/login` `{username,password}` | `{ token, user }` |
| List bookings | `GET /bookings` | array of bookings |
| One booking | `GET /bookings/:id` | booking |
| Update status | `PUT /bookings/:id/status` `{status,note}` | updated booking |
| Delete booking | `DELETE /bookings/:id` | – |
| List services | `GET /services` | array |
| Add service | `POST /services` `{name,description,duration}` | service |
| Edit service | `PUT /services/:id` | service |
| Delete service | `DELETE /services/:id` | – |
| Website settings | `GET /site-settings`, `PUT /site-settings` | settings object |

Booking shape: `{ _id, reference, customerName, phone, vehicleNumber, serviceType, date, time, status, notes, history: [{status, at, note, by}], createdAt }`
(Add `reference`, `notes` and `history` to your Mongoose model.)

## Admin pages

| Address | Page |
|---|---|
| `/admin/login` | Admin login |
| `/admin` | Dashboard |
| `/admin/bookings` | Booking management |
| `/admin/bookings/:id` | Booking details |
| `/admin/services` | Service categories |
| `/admin/website` | Edit customer website |

## Folder structure

- `src/api` – Axios calls (and `mockDb.js` for fake data)
- `src/components` – reusable UI (common, customer, admin)
- `src/context` – Auth, site settings, toasts
- `src/hooks` – data hooks
- `src/layouts` – admin page shell
- `src/pages` – customer and admin pages
- `src/routes` – route table and protected route
- `src/styles` – CSS variables and styles
- `src/utils` – constants and helpers

## Customer website

| Address | Page |
|---|---|
| `/` | Home (hero, services, steps, reviews, contact) |
| `/book` | Book a vehicle service (`/book?service=Oil%20change` pre-selects a service) |
| `/confirmation` | Booking confirmation ticket |
| `/my-booking` | Find a booking (reference + phone), edit or cancel it |

Texts, photo, contact details and the announcement bar come from **Admin > Edit website**. The service list comes from **Admin > Service categories**.

### Extra API endpoints the customer site needs

| Action | Request | Response |
|---|---|---|
| Create booking | `POST /bookings` `{customerName, phone, vehicleNumber, serviceType, date, time}` | booking with `_id`, `reference`, `status: "Pending"` |
| Find my booking | `GET /bookings/lookup?reference=&phone=` | booking (404 if reference and phone do not match) |
| Edit my booking | `PUT /bookings/:id` `{...fields, verifyPhone}` | updated booking (Approved goes back to Pending) |
| Cancel my booking | `PUT /bookings/:id/cancel` `{phone}` | booking with `status: "Cancelled"` |

Booking statuses are now: `Pending`, `Approved`, `Completed`, `Rejected`, `Cancelled`.
