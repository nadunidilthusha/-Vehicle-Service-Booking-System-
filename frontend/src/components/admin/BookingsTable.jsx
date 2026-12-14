// components/admin/BookingsTable.jsx – table of bookings with action buttons
// Pass `compact` to hide the action column (used on the dashboard).
import { useNavigate } from "react-router-dom";
import StatusChip from "../common/StatusChip";
import Icon from "../common/Icon";
import { formatDate, initials } from "../../utils/formatDate";

export function CustomerCell({ b }) {
  return (
    <div className="cu">
      <span className="av sm">{initials(b.customerName)}</span>
      <div><b>{b.customerName}</b><small>{b.phone}</small></div>
    </div>
  );
}

export default function BookingsTable({ rows, compact = false, onApprove, onComplete, onReject, onDelete }) {
  const navigate = useNavigate();
  const open = (id) => navigate(`/admin/bookings/${id}`);
  const stop = (fn) => (e) => { e.stopPropagation(); fn(); };

  return (
    <div className="tw">
      <table>
        <thead>
          <tr>
            <th>Reference</th><th>Customer</th>
            {!compact && <th>Vehicle</th>}
            <th>Service</th>
            <th>{compact ? "Date" : "Appointment"}</th><th>Status</th>
            {!compact && <th className="ac">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((b) => (
            <tr key={b._id} className="row" onClick={() => open(b._id)}>
              <td><span className="ref">{b.reference}</span></td>
              <td><CustomerCell b={b} /></td>
              {!compact && <td>{b.vehicleNumber}</td>}
              <td>{b.serviceType}</td>
              <td>{formatDate(b.date)}<small>{b.time}</small></td>
              <td><StatusChip status={b.status} /></td>
              {!compact && (
                <td className="ac">
                  <button className="xb" title="View details" aria-label="View details" onClick={stop(() => open(b._id))}><Icon name="eye" /></button>
                  {b.status === "Pending" && <button className="xb ok" title="Approve" aria-label="Approve" onClick={stop(() => onApprove(b))}><Icon name="check" /></button>}
                  {b.status === "Approved" && <button className="xb ok" title="Mark completed" aria-label="Mark completed" onClick={stop(() => onComplete(b))}><Icon name="wrench" /></button>}
                  {(b.status === "Pending" || b.status === "Approved") && <button className="xb no" title="Reject" aria-label="Reject" onClick={stop(() => onReject(b))}><Icon name="x" /></button>}
                  <button className="xb del" title="Delete" aria-label="Delete" onClick={stop(() => onDelete(b))}><Icon name="trash" /></button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
