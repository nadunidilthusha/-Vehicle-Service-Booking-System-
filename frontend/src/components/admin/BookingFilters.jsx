// components/admin/BookingFilters.jsx – status tabs, search box and date filter
import { STATUSES } from "../../utils/constants";
import Icon from "../common/Icon";
import Button from "../common/Button";

export default function BookingFilters({ tab, q, date, counts, onChange, onClear }) {
  return (
    <>
      <div className="tabs">
        {["All", ...STATUSES].map((s) => (
          <button key={s} className={tab === s ? "on" : ""} onClick={() => onChange({ tab: s })}>
            {s}<span>{counts[s] ?? 0}</span>
          </button>
        ))}
      </div>
      <div className="tool">
        <div className="sf">
          <Icon name="search" />
          <input value={q} onChange={(e) => onChange({ q: e.target.value })} placeholder="Search by reference, name, phone or vehicle" aria-label="Search bookings" />
        </div>
        <div className="df">
          <label htmlFor="bf-date">Date</label>
          <input id="bf-date" type="date" value={date} onChange={(e) => onChange({ date: e.target.value })} />
        </div>
        <Button variant="ghost" onClick={onClear}>Clear filters</Button>
      </div>
    </>
  );
}
