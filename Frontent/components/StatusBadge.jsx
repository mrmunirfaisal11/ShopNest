const styles = {
  pending: "bg-amber-100 text-amber-800",
  processing: "bg-sky-100 text-sky-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-rose-100 text-rose-800",
};

export default function StatusBadge({ status = "pending" }) {
  return (
    <span className={`badge ${styles[status] || "bg-slate-100 text-slate-700"}`}>
      {status}
    </span>
  );
}
