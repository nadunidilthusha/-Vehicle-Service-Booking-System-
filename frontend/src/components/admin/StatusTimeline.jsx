// components/admin/StatusTimeline.jsx – progress steps + activity history of one booking
import { formatDateTime } from "../../utils/formatDate";
import Icon from "../common/Icon";

export function StatusSteps({ status }) {
  const steps = status === "Rejected" || status === "Cancelled" ? ["Pending", status] : ["Pending", "Approved", "Completed"];
  const ix = steps.indexOf(status);
  return (
    <div className="stp">
      {steps.map((s, i) => (
        <div key={s} className={`${i < ix ? "done" : ""} ${i === ix ? `cur ${s === "Rejected" || s === "Cancelled" ? "rej" : ""}` : ""}`}>
          <i>{i < ix ? <Icon name="check" /> : i + 1}</i>{s}
        </div>
      ))}
    </div>
  );
}

export default function StatusTimeline({ history = [] }) {
  return (
    <ul className="tl">
      {[...history].reverse().map((h, i) => (
        <li key={i}>
          <i className={h.status.toLowerCase()} />
          <div>
            <b>{h.status}</b>
            <small>{formatDateTime(h.at)} · {h.by}</small>
            {h.note && <p>{h.note}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
