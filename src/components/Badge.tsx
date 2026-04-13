interface BadgeProps {
  status: "PASS" | "WARN" | "FAIL" | "success" | "partial" | "empty" | "done";
}

const config: Record<string, { label: string; classes: string }> = {
  PASS: {
    label: "PASS",
    classes: "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/30",
  },
  WARN: {
    label: "WARN",
    classes: "bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/30",
  },
  FAIL: {
    label: "FAIL",
    classes: "bg-rose-500/10 text-rose-400 ring-1 ring-rose-500/30",
  },
  success: {
    label: "Success",
    classes: "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/30",
  },
  partial: {
    label: "Partial",
    classes: "bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/30",
  },
  empty: {
    label: "Empty",
    classes: "bg-slate-500/10 text-slate-400 ring-1 ring-slate-500/30",
  },
  done: {
    label: "Done",
    classes: "bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/30",
  },
};

export default function Badge({ status }: BadgeProps) {
  const { label, classes } = config[status] ?? config.done;
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${classes}`}
    >
      {label}
    </span>
  );
}
