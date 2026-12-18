// routes/CustomerRoutes.jsx – the customer website pages
// customerRouteElements is also used by AppRoutes.jsx (the "everything in one app" mode).
import { Route, Routes } from "react-router-dom";
import CustomerLayout from "../layouts/CustomerLayout";
import HomePage from "../pages/customer/HomePage";
import BookingPage from "../pages/customer/BookingPage";
import ConfirmationPage from "../pages/customer/ConfirmationPage";
import MyBookingPage from "../pages/customer/MyBookingPage";
import NotFoundPage from "../pages/NotFoundPage";

export const customerRouteElements = (
  <Route element={<CustomerLayout />}>
    <Route path="/" element={<HomePage />} />
    <Route path="/book" element={<BookingPage />} />
    <Route path="/confirmation" element={<ConfirmationPage />} />
    <Route path="/my-booking" element={<MyBookingPage />} />
  </Route>
);

export default function CustomerRoutes() {
  return (
    <Routes>
      {customerRouteElements}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
