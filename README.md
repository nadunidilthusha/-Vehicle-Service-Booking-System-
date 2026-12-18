# Vehicle Service Booking System

A full-stack web application for vehicle service centers, built with the **MERN stack** (MongoDB, Express, React, Node.js).

Customers book service appointments online. Admins log in to approve, reject or complete bookings, manage service categories and edit the customer website, all from one dashboard.

> Built as a 1-month internship project.

---

## Table of contents

1. [Features](#features)
2. [Tech stack](#tech-stack)
3. [Project structure](#project-structure)
4. [Getting started](#getting-started)
5. [Environment variables](#environment-variables)
6. [Running the project](#running-the-project)
7. [Pages and routes](#pages-and-routes)
8. [API reference](#api-reference)
9. [Booking rules](#booking-rules)
10. [Security](#security)
11. [Deployment](#deployment)
12. [Scope and future work](#scope-and-future-work)

---

## Features

### Customer website
- **Home page** with hero section, services overview, how it works, reviews and contact details
- **Online booking form** with validation, a live booking summary and time-slot picker (past times and Sundays are blocked)
- **Booking confirmation** ticket with booking reference, customer, vehicle, service, date, time and status
- **My booking**: find a booking with its reference and phone number, then **edit** or **cancel** it
- Responsive design for phones, tablets and desktops

### Admin panel
- **Secure login** with JWT, form validation and protected pages
- **Dashboard** with total, pending, approved and completed bookings, a daily bookings chart, a status chart, recent bookings and today's appointments
- **Booking management**: search, filter by status and date, pagination, approve, reject, mark completed, delete, export to CSV
- **Booking details**: customer, vehicle and appointment information, status progress and full activity history
- **Service categories**: add, edit and delete the services customers can choose
- **Edit website**: change the brand name, hero text and photo, contact details and an announcement bar, with a live preview

---

## Tech stack

| Part | Technologies |
|---|---|
| Frontend | React 18, Vite, React Router, Axios, plain CSS |
| Backend | Node.js, Express, Mongoose |
| Database | MongoDB (local or MongoDB Atlas) |
| Authentication | JWT (jsonwebtoken), bcrypt (bcryptjs) |
| Security | Helmet, CORS, rate limiting, input validation |
| Notifications | Toast messages in the interface |

---

## Project structure

```
vehicle-service-booking-system/
├── frontend/                 React app (customer website + admin panel)
│   ├── src/
│   │   ├── api/              Axios calls (and a mock database for development)
│   │   ├── apps/             CustomerApp and AdminApp (for the two-URL setup)
│   │   ├── components/       common, customer and admin components
│   │   ├── context/          Auth, site settings and toast providers
│   │   ├── hooks/            data and form hooks
│   │   ├── layouts/          customer and admin page layouts
│   │   ├── pages/            customer and admin pages
│   │   ├── routes/           routes and the protected route
│   │   ├── styles/           CSS
│   │   └── utils/            constants, validators and helpers
│   ├── .env.example
│   └── package.json
│
├── backend/                  Node + Express API
│   ├── config/               environment, database connection, default data
│   ├── controllers/          logic of each route
│   ├── middleware/           login check, rate limits, error handling
│   ├── models/               User, Booking, ServiceCategory, SiteSettings
│   ├── routes/               API route files
│   ├── scripts/              seed script and end-to-end smoke test
│   ├── utils/                validators, time helpers and small helpers
│   ├── app.js                Express app
│   ├── server.js             starts the server
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## Getting started

### Requirements

- [Node.js](https://nodejs.org) 18.17 or newer
- [MongoDB](https://www.mongodb.com/try/download/community) installed locally **or** a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- Git

### 1. Clone the project

```bash
git clone https://github.com/<your-username>/vehicle-service-booking-system.git
cd vehicle-service-booking-system
```

### 2. Set up the backend

```bash
cd backend
npm install
cp .env.example .env        # Windows: copy .env.example .env
```

Open `backend/.env` and set `MONGODB_URI` and `JWT_SECRET` (see [Environment variables](#environment-variables)). Then start it:

```bash
npm run dev
```

The API runs on **http://localhost:5000/api**. On the first start it creates the admin account and the default service categories automatically.

Optional: add about 40 sample bookings for a demo.

```bash
npm run seed:demo
```

### 3. Set up the frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env        # Windows: copy .env.example .env
```

In `frontend/.env`, connect the frontend to the backend:

```
VITE_API_URL=http://localhost:5000/api
VITE_USE_MOCK=false
```

> **No backend yet?** Keep `VITE_USE_MOCK=true`. The frontend then works on fake data stored in the browser, so you can try every page without the backend.

### 4. Open the app

```bash
npm run dev
```

| What | Address |
|---|---|
| Customer website | http://localhost:5173/ |
| Admin panel | http://localhost:5173/admin/login |

**Admin login (default):** username `admin` and password `admin123`. Change the password after your first login.

---

## Environment variables

### Backend (`backend/.env`)

| Variable | Description | Default |
|---|---|---|
| `NODE_ENV` | `development` or `production` | `development` |
| `PORT` | API port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/vehicle_service` |
| `JWT_SECRET` | Long random text used to sign login tokens (**required in production**) | none |
| `JWT_EXPIRES_IN` | How long a login lasts | `7d` |
| `CLIENT_URLS` | Website addresses allowed to call the API (comma separated) | `http://localhost:5173,http://localhost:5174` |
| `ADMIN_USERNAME` | First admin account username | `admin` |
| `ADMIN_PASSWORD` | First admin account password | `admin123` |
| `SLOT_CAPACITY` | Active bookings one time slot can hold (`0` = unlimited) | `3` |
| `BUSINESS_TIMEZONE` | Time zone used for "today" and past-time checks | `Asia/Colombo` |
| `TRUST_PROXY` | Set to `1` behind a hosting proxy (Render, Railway) | `0` |

Generate a strong secret with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### Frontend (`frontend/.env`)

| Variable | Description | Default |
|---|---|---|
| `VITE_API_URL` | Address of the backend API | `http://localhost:5000/api` |
| `VITE_USE_MOCK` | `true` = fake browser data, `false` = real backend | `true` |

---

## Running the project

### Backend scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the API and restart on file changes |
| `npm start` | Start the API (production) |
| `npm run seed` | Create the admin account and default services if they are missing |
| `npm run seed:demo` | Also add about 40 sample bookings |
| `npm run smoke` | Test the whole API end to end (start the API first) |

### Frontend scripts

| Command | What it does |
|---|---|
| `npm run dev` | Customer website and admin panel together on one address |
| `npm run dev:customer` | Customer website only: http://localhost:5173/ |
| `npm run dev:admin` | Admin panel only: http://localhost:5174/admin/login |
| `npm run dev:both` | Both of the above in one terminal |
| `npm run build` | Build two separate sites: `dist/customer` and `dist/admin` |

> When the customer site and admin panel run on two addresses with fake data (`VITE_USE_MOCK=true`), each keeps its own fake data. With the real backend they share the same data.

---

## Pages and routes

### Customer website

| Address | Page |
|---|---|
| `/` | Home |
| `/book` | Book a vehicle service |
| `/confirmation` | Booking confirmation |
| `/my-booking` | Find, edit or cancel a booking |

### Admin panel

| Address | Page |
|---|---|
| `/admin/login` | Admin login |
| `/admin` | Dashboard |
| `/admin/bookings` | Booking management |
| `/admin/bookings/:id` | Booking details |
| `/admin/services` | Service categories |
| `/admin/website` | Edit customer website |

---

## API reference

Base address: `http://localhost:5000/api`. Answers are JSON. Errors look like `{ "message": "..." }`.
Admin routes need the header `Authorization: Bearer <token>`.

### Auth

| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/auth/login` | Public | Log in with `{username, password}`, returns `{token, user}` |
| GET | `/auth/me` | Admin | Current admin |
| PUT | `/auth/password` | Admin | Change password |

### Bookings

| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/bookings` | Public | Create a booking |
| GET | `/bookings/lookup?reference=&phone=` | Public | Find a booking (reference and phone must match) |
| PUT | `/bookings/:id` | Public | Customer edits their booking (needs `verifyPhone`) |
| PUT | `/bookings/:id/cancel` | Public | Customer cancels their booking (needs `phone`) |
| GET | `/bookings` | Admin | List bookings (optional `status`, `date`, `q`) |
| GET | `/bookings/:id` | Admin | One booking |
| PUT | `/bookings/:id/status` | Admin | Change the status `{status, note}` |
| DELETE | `/bookings/:id` | Admin | Delete a booking |

### Service categories

| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/services` | Public | List services |
| POST | `/services` | Admin | Add a service |
| PUT | `/services/:id` | Admin | Edit a service |
| DELETE | `/services/:id` | Admin | Delete a service |

### Website settings

| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/site-settings` | Public | Read the website texts, photo and contact details |
| PUT | `/site-settings` | Admin | Save the website settings |

### Other

| Method | Route | Description |
|---|---|---|
| GET | `/health` | Shows whether the API and database are running |

### Booking example

```json
{
  "_id": "6650f1c2a1b2c3d4e5f60718",
  "reference": "GL-20261214-K7P2",
  "customerName": "Nimal Perera",
  "phone": "0771234567",
  "vehicleNumber": "CAB-4821",
  "serviceType": "Oil change",
  "date": "2026-12-14",
  "time": "10:00 AM",
  "status": "Pending",
  "history": [
    { "status": "Pending", "at": "2026-12-11T09:30:00.000Z", "note": "Booking submitted online", "by": "Customer" }
  ],
  "createdAt": "2026-12-11T09:30:00.000Z"
}
```

---

## Booking rules

- Booking statuses: `Pending`, `Approved`, `Completed`, `Rejected`, `Cancelled`
- Bookings cannot be made for Sundays, past dates or past time slots today
- The chosen service must exist in the service categories
- Each time slot holds a limited number of active bookings (`SLOT_CAPACITY`)
- Customers can only edit or cancel `Pending` or `Approved` bookings, and only with the correct phone number
- Editing an `Approved` booking sends it back to `Pending` so the team can approve the new details
- Every change is recorded in the booking history

---

## Security

- Passwords are hashed with bcrypt and never stored or returned as plain text
- JWT authentication protects every admin route and admin page
- Rate limits on login and public booking actions
- Helmet security headers and CORS limited to the allowed website addresses
- Input is validated on the server for every route

---

## Deployment

A simple setup that fits this project:

| Part | Suggested service |
|---|---|
| Customer website | Vercel (build command `npm run build:customer`, output `dist/customer`) |
| Admin panel | Vercel (build command `npm run build:admin`, output `dist/admin`) |
| API | Render or Railway (build `npm install`, start `npm start`) |
| Database | MongoDB Atlas |

Checklist before going live:

1. Put the Atlas connection string in `MONGODB_URI`
2. Set `NODE_ENV=production`, a strong `JWT_SECRET` and a new `ADMIN_PASSWORD`
3. Set `TRUST_PROXY=1` and `CLIENT_URLS` to your real website addresses
4. In the frontend, set `VITE_API_URL` to your live API address and `VITE_USE_MOCK=false`
5. In the customer build set `VITE_ADMIN_URL`, and in the admin build set `VITE_CUSTOMER_URL`, so the links between the two sites point to the live addresses

---

## Scope and future work

Included: customer booking, admin login, booking approval and status management, service category management, dashboard overview and website editing.

Outside the basic scope: billing and payments, SMS or email notifications, and inventory management.

Ideas for later: email or SMS confirmations, separate admin roles, paging for very large booking lists, and a calendar view.

---

## Author

Built by **<your name>** as a 1-month internship project.
