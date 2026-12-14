// components/common/Modal.jsx – pop-up window with a blurred page behind it
import { useEffect } from "react";

export default function Modal({ open, onClose, children, maxWidth }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="ov" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="mdl" role="dialog" aria-modal="true" style={maxWidth ? { maxWidth } : undefined}>
        {children}
      </div>
    </div>
  );
}
