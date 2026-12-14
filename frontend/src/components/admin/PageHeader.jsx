// components/admin/PageHeader.jsx – page title, short text and action buttons
export default function PageHeader({ title, subtitle, children }) {
  return (
    <div className="ph">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children && <div className="acts">{children}</div>}
    </div>
  );
}
