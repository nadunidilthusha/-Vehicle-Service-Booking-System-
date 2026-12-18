// pages/NotFoundPage.jsx
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
      <div>
        <h1 style={{ fontSize: "3rem" }}>404</h1>
        <p style={{ color: "var(--muted)", margin: "8px 0 20px" }}>This page could not be found.</p>
        <Link className="btn p" to="/">Go home</Link>
      </div>
    </div>
  );
}
