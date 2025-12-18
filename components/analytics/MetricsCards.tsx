export default function MetricsCards() {
  // stubbed metrics; you can call /api/analytics endpoint later
  const metrics = [
    { label: "Open Deals", value: 18 },
    { label: "Avg Health", value: "62" },
    { label: "High-Risk Deals", value: 4 },
    { label: "This Week Meetings", value: 9 },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {metrics.map(m => (
        <div
          key={m.label}
          className="bg-slate-900/80 border border-slate-800 rounded-xl px-3 py-3 text-sm"
        >
          <div className="text-slate-400 text-xs">{m.label}</div>
          <div className="text-xl font-semibold mt-1">{m.value}</div>
        </div>
      ))}
    </div>
  );
}
