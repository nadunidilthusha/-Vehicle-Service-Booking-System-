// routes/AppRoutes.jsx – customer website + admin panel together (used by `npm run dev`, one URL)
import { Route, Routes } from "react-router-dom";
import { customerRouteElements } from "./CustomerRoutes";
import { adminRouteElements } from "./AdminRoutes";
import NotFoundPage from "../pages/NotFoundPage";

export default function AppRoutes() {
  return (
    <Routes>
      {customerRouteElements}
      {adminRouteElements}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
