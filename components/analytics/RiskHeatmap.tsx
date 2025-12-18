"use client";

import { useEffect, useState } from "react";

type Cell = {
  stage: string;
  week: string;
  avgRisk: number;
  count: number;
};

export default function RiskHeatmap() {
  const [cells, setCells] = useState<Cell[]>([]);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_BASE_URL;
    fetch(`${base}/api/analytics/heatmap`)
      .then(res => res.json())
      .then(setCells)
      .catch(() => setCells([]));
  }, []);

  const stages = Array.from(new Set(cells.map(c => c.stage)));
  const weeks = Array.from(new Set(cells.map(c => c.week)));

  const riskToColor = (risk: number) => {
    if (risk >= 70) return "bg-rose-500/70";
    if (risk >= 40) return "bg-amber-500/70";
    return "bg-emerald-500/70";
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
      <h2 className="text-lg font-semibold mb-3">Risk Heatmap</h2>
      {cells.length === 0 ? (
        <div className="text-xs text-slate-500">No data yet.</div>
      ) : (
        <div className="overflow-x-auto text-xs">
          <table className="border-collapse">
            <thead>
              <tr>
                <th className="border border-slate-700 px-2 py-1 bg-slate-900"></th>
                {weeks.map(w => (
                  <th
                    key={w}
                    className="border border-slate-700 px-2 py-1 bg-slate-900 text-slate-300"
                  >
                    {w}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stages.map(stage => (
                <tr key={stage}>
                  <td className="border border-slate-700 px-2 py-1 text-slate-300 bg-slate-900">
                    {stage}
                  </td>
                  {weeks.map(week => {
                    const cell = cells.find(c => c.stage === stage && c.week === week);
                    if (!cell) {
                      return (
                        <td
                          key={week}
                          className="border border-slate-800 px-2 py-2 bg-slate-950"
                        />
                      );
                    }
                    return (
                      <td
                        key={week}
                        className="border border-slate-800 px-2 py-2 text-center"
                      >
                        <div
                          className={`w-10 h-10 rounded-md mx-auto flex items-center justify-center text-[10px] text-slate-950 ${riskToColor(
                            cell.avgRisk
                          )}`}
                        >
                          {cell.avgRisk}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
