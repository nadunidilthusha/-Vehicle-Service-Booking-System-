// components/common/EmptyState.jsx
import Icon from "./Icon";

export default function EmptyState({ icon = "search", title, text, children }) {
  return (
    <div className="empty">
      <div className="ei"><Icon name={icon} /></div>
      <b>{title}</b>
      {text && <small>{text}</small>}
      {children}
    </div>
  );
}
