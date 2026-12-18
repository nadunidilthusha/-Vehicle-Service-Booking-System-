// components/common/Button.jsx
// variant: "primary" | "ghost" | "danger"   size: "md" | "sm"
const VARIANT = { primary: "p", ghost: "g", danger: "d" };

export default function Button({ variant = "primary", size = "md", loading = false, icon, children, className = "", ...rest }) {
  return (
    <button className={`btn ${VARIANT[variant]} ${size === "sm" ? "sm" : ""} ${className}`} disabled={loading || rest.disabled} {...rest}>
      {loading ? <span className="spin" /> : icon}
      {children}
    </button>
  );
}
