type Props = {
  score: number;
  bucket: string;
};

export default function HealthBadge({ score, bucket }: Props) {
  const color =
    bucket === "low"
      ? "bg-emerald-500/20 text-emerald-300"
      : bucket === "medium"
      ? "bg-amber-500/20 text-amber-300"
      : "bg-rose-500/20 text-rose-300";

  return (
    <div className={`px-3 py-1 rounded-full text-sm flex items-center gap-2 ${color}`}>
      <span>Health {score ?? "n/a"}</span>
      <span className="uppercase text-[10px] tracking-wide">{bucket || "n/a"}</span>
    </div>
  );
}
