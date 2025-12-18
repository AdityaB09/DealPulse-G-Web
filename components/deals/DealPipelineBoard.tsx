"use client";

import { useEffect, useState } from "react";
import DealCard from "./DealCard";

type Deal = {
  id: string;
  name: string;
  stage: string;
  amount: number;
  currentHealthScore: number;
  currentHealthBucket: string;
};

const stages = ["prospecting", "discovery", "evaluation", "proposal", "negotiation"];

export default function DealPipelineBoard() {
  const [deals, setDeals] = useState<Deal[]>([]);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_BASE_URL;
    fetch(`${base}/api/deals`)
      .then(res => res.json())
      .then(setDeals)
      .catch(() => setDeals([]));
  }, []);

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
      <h2 className="text-lg font-semibold mb-3">Pipeline</h2>
      <div className="grid md:grid-cols-5 gap-3">
        {stages.map(stage => (
          <div key={stage} className="bg-slate-950/40 rounded-lg p-2 min-h-[160px]">
            <div className="text-xs uppercase tracking-wide text-slate-400 mb-2">
              {stage}
            </div>
            <div className="space-y-2">
              {deals
                .filter(d => d.stage === stage)
                .map(d => (
                  <DealCard key={d.id} deal={d} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
