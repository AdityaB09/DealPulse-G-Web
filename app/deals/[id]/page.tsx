import DealTimeline from "../../../components/deals/DealTimeline";
import HealthBadge from "../../../components/deals/HealthBadge";
import CoachingChips from "../../../components/deals/CoachingChips";
import KnowledgeGraphView from "../../../components/graph/KnowledgeGraphView";

async function fetchDeal(id: string) {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  const res = await fetch(`${base}/api/deals/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export default async function DealDetailPage({ params }: { params: { id: string } }) {
  const deal = await fetchDeal(params.id);
  if (!deal) {
    return <main className="p-6">Deal not found.</main>;
  }

  return (
    <main className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{deal.name}</h1>
          <p className="text-sm text-slate-400">Stage: {deal.stage} • Amount: ${deal.amount}</p>
        </div>
        <HealthBadge score={deal.currentHealthScore} bucket={deal.currentHealthBucket} />
      </div>
      <CoachingChips deal={deal} />
      <div className="grid md:grid-cols-2 gap-6">
        <DealTimeline dealId={params.id} />
        <KnowledgeGraphView dealId={params.id} />
      </div>
    </main>
  );
}
