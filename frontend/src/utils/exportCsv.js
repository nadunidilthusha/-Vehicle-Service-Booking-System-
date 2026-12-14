// utils/exportCsv.js – downloads a list of bookings as a CSV file
export function exportBookingsCsv(list) {
  const rows = [["Reference", "Customer", "Phone", "Vehicle", "Service", "Date", "Time", "Status"]].concat(
    list.map((b) => [b.reference, b.customerName, b.phone, b.vehicleNumber, b.serviceType, b.date, b.time, b.status])
  );
  const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "bookings.csv";
  a.click();
  URL.revokeObjectURL(a.href);
}
