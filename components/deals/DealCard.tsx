import Link from "next/link";

type Props = {
  deal: {
    id: string;
    name: string;
    amount: number;
    currentHealthScore: number;
    currentHealthBucket: string;
  };
};

export default function DealCard({ deal }: Props) {
  return (
    <Link
      href={`/deals/${deal.id}`}
      className="block bg-slate-900/80 hover:bg-slate-800 border border-slate-800 rounded-lg px-3 py-2 text-xs"
    >
      <div className="font-medium text-slate-100 truncate">{deal.name}</div>
      <div className="text-slate-400 mt-1">${deal.amount}</div>
      <div className="mt-1 text-[10px]">
        Health: <span className="font-semibold">{deal.currentHealthScore}</span>{" "}
        <span className="inline-block px-1 rounded bg-slate-800">
          {deal.currentHealthBucket || "n/a"}
        </span>
      </div>
    </Link>
  );
}
