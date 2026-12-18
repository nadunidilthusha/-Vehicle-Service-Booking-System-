// components/common/FormField.jsx – label + input/textarea + error message
// <FormField label="Name" id="name" value={v} onChange={...} error={errors.name} />
export default function FormField({ label, id, error, as = "input", hint, children, ...props }) {
  const Tag = as;
  return (
    <div className={`fld ${error ? "bad" : ""}`}>
      {label && <label htmlFor={id}>{label}</label>}
      {children || <Tag id={id} {...props} />}
      {hint && !error && <small>{hint}</small>}
      <div className="err">{error}</div>
    </div>
  );
}
