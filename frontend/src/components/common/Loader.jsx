// components/common/Loader.jsx
export default function Loader({ text = "Loading…" }) {
  return (
    <div className="empty" role="status">
      <div className="ei"><span className="spin" style={{ borderColor: "rgba(22,163,74,.25)", borderTopColor: "#16a34a" }} /></div>
      <small>{text}</small>
    </div>
  );
}
