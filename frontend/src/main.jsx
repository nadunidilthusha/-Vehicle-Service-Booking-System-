// main.jsx – app entry point
// VITE_APP decides what this build contains:
//   "customer" -> only the customer website   (npm run dev:customer)
//   "admin"    -> only the admin panel         (npm run dev:admin)
//   not set    -> both together in one app     (npm run dev)
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./styles/variables.css";
import "./styles/global.css";
import "./styles/admin.css";
import "./styles/customer.css";

let load;
if (import.meta.env.VITE_APP === "customer") load = () => import("./apps/CustomerApp.jsx");
else if (import.meta.env.VITE_APP === "admin") load = () => import("./apps/AdminApp.jsx");
else load = () => import("./App.jsx");

load().then(({ default: App }) => {
  ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
});
