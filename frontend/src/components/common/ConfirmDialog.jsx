// components/common/ConfirmDialog.jsx – "Are you sure?" pop-up
// withNote: shows an optional note box and passes the text to onConfirm(note)
import { useState } from "react";
import Modal from "./Modal";
import Button from "./Button";

export default function ConfirmDialog({ open, title, message, confirmLabel = "Confirm", danger = false, withNote = false, onConfirm, onCancel }) {
  const [note, setNote] = useState("");
  const close = () => { setNote(""); onCancel(); };
  const ok = () => { const n = note.trim(); setNote(""); onConfirm(n); };

  return (
    <Modal open={open} onClose={close}>
      <h3>{title}</h3>
      <p className="s">{message}</p>
      {withNote && (
        <div className="fld">
          <label htmlFor="cd-note">Note (optional)</label>
          <textarea id="cd-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Requested slot is fully booked" />
        </div>
      )}
      <div className="ft">
        <Button variant="ghost" onClick={close}>Cancel</Button>
        <Button variant={danger ? "danger" : "primary"} onClick={ok} autoFocus>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}
