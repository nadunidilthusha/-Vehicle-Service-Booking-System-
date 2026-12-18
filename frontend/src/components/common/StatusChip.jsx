// components/common/StatusChip.jsx – coloured Pending / Approved / Completed / Rejected label
export default function StatusChip({ status }) {
  return <span className={`chip ${status.toLowerCase()}`}>{status}</span>;
}
