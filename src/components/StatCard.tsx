interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  accent?: string;
}

export default function StatCard({
  label,
  value,
  sub,
  accent = "blue",
}: StatCardProps) {
  const ring =
    {
      blue: "ring-blue-500/30 bg-blue-500/5",
      cyan: "ring-cyan-500/30 bg-cyan-500/5",
      violet: "ring-violet-500/30 bg-violet-500/5",
      emerald: "ring-emerald-500/30 bg-emerald-500/5",
      amber: "ring-amber-500/30 bg-amber-500/5",
      rose: "ring-rose-500/30 bg-rose-500/5",
    }[accent] ?? "ring-blue-500/30 bg-blue-500/5";

  const text =
    {
      blue: "text-blue-400",
      cyan: "text-cyan-400",
      violet: "text-violet-400",
      emerald: "text-emerald-400",
      amber: "text-amber-400",
      rose: "text-rose-400",
    }[accent] ?? "text-blue-400";

  return (
    <div className={`rounded-xl p-5 ring-1 ${ring}`}>
      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
        {label}
      </p>
      <p className={`mt-2 text-3xl font-bold ${text}`}>
        {typeof value === "number" ? value.toLocaleString() : value}
      </p>
      {sub && <p className="mt-1 text-xs text-slate-500">{sub}</p>}
    </div>
  );
}
