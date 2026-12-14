// components/customer/IconField.jsx – label + input (or select) with a green icon + error message
import Icon from "../common/Icon";

export default function IconField({ label, id, icon, error, hint, as = "input", children, ...props }) {
  const Tag = as;
  return (
    <div className={`field ${error ? "bad" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <div className="inp">
        <Icon name={icon} />
        {children || <Tag id={id} {...props} />}
      </div>
      {hint && <span className="fhint">{hint}</span>}
      <span className="err">{error}</span>
    </div>
  );
}
