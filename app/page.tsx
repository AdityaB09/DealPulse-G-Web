import MetricsCards from "../components/analytics/MetricsCards";
import RiskHeatmap from "../components/analytics/RiskHeatmap";
import DealPipelineBoard from "../components/deals/DealPipelineBoard";

export default function HomePage() {
  return (
    <main className="p-6 space-y-6">
      <MetricsCards />
      <div className="grid md:grid-cols-2 gap-6">
        <RiskHeatmap />
        <DealPipelineBoard />
      </div>
    </main>
  );
}
