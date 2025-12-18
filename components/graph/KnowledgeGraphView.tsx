"use client";

import { useEffect, useState } from "react";

type Node = {
  id: string;
  label: string;
  nodeType: string;
  size: number;
};

type Edge = {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  edgeType: string;
};

type Props = {
  dealId: string;
};

export default function KnowledgeGraphView({ dealId }: Props) {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_BASE_URL;
    fetch(`${base}/api/graph/${dealId}`)
      .then(res => res.json())
      .then(data => {
        setNodes(data.nodes || []);
        setEdges(data.edges || []);
      })
      .catch(() => {
        setNodes([]);
        setEdges([]);
      });
  }, [dealId]);

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
      <h2 className="text-lg font-semibold mb-3">Deal Graph</h2>
      {nodes.length === 0 ? (
        <div className="text-xs text-slate-500">
          No graph nodes yet. Create some graph_nodes rows in Postgres to see visualization.
        </div>
      ) : (
        <div className="space-y-2 text-xs max-h-80 overflow-y-auto">
          <div className="font-semibold text-slate-300">Nodes</div>
          <ul className="space-y-1">
            {nodes.map(n => (
              <li key={n.id} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                <span className="text-slate-200">{n.label}</span>
                <span className="text-slate-500">({n.nodeType})</span>
              </li>
            ))}
          </ul>
          <div className="font-semibold text-slate-300 mt-2">Edges</div>
          <ul className="space-y-1">
            {edges.map(e => (
              <li key={e.id} className="text-slate-400">
                {e.sourceNodeId.slice(0, 4)} → {e.targetNodeId.slice(0, 4)}{" "}
                <span className="text-slate-500">({e.edgeType})</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
