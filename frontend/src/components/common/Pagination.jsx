// components/common/Pagination.jsx
export default function Pagination({ page, pageSize, total, onChange }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const nums = Array.from({ length: pages }, (_, i) => i + 1).filter((p) => Math.abs(p - page) <= 2 || p === 1 || p === pages);
  const from = total ? (page - 1) * pageSize + 1 : 0;
  const to = Math.min(page * pageSize, total);

  return (
    <div className="pg">
      <span>Showing {from}–{to} of {total} bookings</span>
      <div className="pgb">
        <button onClick={() => onChange(page - 1)} disabled={page <= 1} aria-label="Previous page">‹</button>
        {nums.map((p) => (
          <button key={p} className={p === page ? "on" : ""} onClick={() => onChange(p)}>{p}</button>
        ))}
        <button onClick={() => onChange(page + 1)} disabled={page >= pages} aria-label="Next page">›</button>
      </div>
    </div>
  );
}
