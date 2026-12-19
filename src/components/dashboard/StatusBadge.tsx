const colors: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-800",
  Confirmed: "bg-blue-100 text-blue-800",
  Processing: "bg-indigo-100 text-indigo-800",
  "Ready for Delivery": "bg-purple-100 text-purple-800",
  "Out for Delivery": "bg-cyan-100 text-cyan-800",
  Delivered: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
  Paid: "bg-green-100 text-green-800",
  Unpaid: "bg-amber-100 text-amber-800",
};

export default function StatusBadge({ value }: { value: string }) {
  return (
    <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${colors[value] ?? "bg-gray-100 text-gray-800"}`}>
      {value}
    </span>
  );
}