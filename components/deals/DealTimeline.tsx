"use client";

import { useEffect, useState } from "react";

type Interaction = {
  id: string;
  type: string;
  ts: string;
  sentimentLabel: string;
  intentLabel: string;
  rawText: string;
};

export default function DealTimeline({ dealId }: { dealId: string }) {
  const [items, setItems] = useState<Interaction[]>([]);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_BASE_URL;
    fetch(`${base}/api/deals/${dealId}/interactions`)
      .then(res => res.json())
      .then(setItems)
      .catch(() => setItems([]));
  }, [dealId]);

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
      <h2 className="text-lg font-semibold mb-3">Timeline</h2>
      <div className="space-y-3 max-h-80 overflow-y-auto text-sm">
        {items.map(it => (
          <div key={it.id} className="border-l border-slate-700 pl-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{new Date(it.ts).toLocaleString()}</span>
              <span className="uppercase">{it.type}</span>
            </div>
            <div className="mt-1 text-slate-200 line-clamp-3">{it.rawText}</div>
            <div className="mt-1 text-[10px] text-slate-400">
              Sentiment: {it.sentimentLabel} • Intent: {it.intentLabel}
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="text-xs text-slate-500">No interactions yet.</div>
        )}
      </div>
    </div>
  );
}
