// components/customer/TimeSlotPicker.jsx – grid of time buttons (past times are disabled for today)
import { TIME_SLOTS } from "../../utils/constants";
import { isoDate, timeToMinutes } from "../../utils/formatDate";

export default function TimeSlotPicker({ date, value, onChange, error }) {
  const now = new Date();
  const isToday = date === isoDate(now);
  const nowMin = now.getHours() * 60 + now.getMinutes();

  return (
    <div className={`field ${error ? "bad" : ""}`}>
      <span className="lbl" id="time-label">Preferred time *</span>
      <div className="slots" role="group" aria-labelledby="time-label">
        {TIME_SLOTS.map((t) => (
          <button key={t} type="button" className="slot" aria-pressed={value === t}
            disabled={!date || (isToday && timeToMinutes(t) <= nowMin)} onClick={() => onChange(t)}>{t}</button>
        ))}
      </div>
      <span className="err">{error}</span>
    </div>
  );
}
