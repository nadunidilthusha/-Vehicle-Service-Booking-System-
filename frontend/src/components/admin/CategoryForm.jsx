// components/admin/CategoryForm.jsx – form inside the "Add / Edit category" pop-up
import { useState } from "react";
import Modal from "../common/Modal";
import Button from "../common/Button";
import FormField from "../common/FormField";
import { validateCategory } from "../../utils/validators";

export default function CategoryForm({ open, initial, existingNames, onSubmit, onCancel }) {
  const [form, setForm] = useState({ name: initial?.name || "", description: initial?.description || "", duration: initial?.duration || "" });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: "" }); };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validateCategory(form, existingNames);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSaving(true);
    try {
      await onSubmit({ name: form.name.trim(), description: form.description.trim(), duration: form.duration.trim() });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={onCancel}>
      <form onSubmit={submit} noValidate>
        <h3>{initial ? "Edit category" : "Add new category"}</h3>
        <p className="s">Customers see these in the service dropdown when booking.</p>
        <FormField label="Category name *" id="cat-name" value={form.name} onChange={set("name")} error={errors.name} placeholder="e.g. Wheel balancing" autoFocus />
        <FormField label="Description" id="cat-desc" as="textarea" value={form.description} onChange={set("description")} placeholder="Short description shown to customers" />
        <FormField label="Estimated duration" id="cat-dur" value={form.duration} onChange={set("duration")} placeholder="e.g. 1 hr" />
        <div className="ft">
          <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
          <Button type="submit" loading={saving}>{initial ? "Save changes" : "Add category"}</Button>
        </div>
      </form>
    </Modal>
  );
}
