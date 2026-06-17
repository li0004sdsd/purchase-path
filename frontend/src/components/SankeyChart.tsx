"use client";
import { Sankey, Tooltip, ResponsiveContainer } from "recharts";
import { SankeyData } from "@/types";

interface Props {
  data: SankeyData;
}

export default function SankeyChart({ data }: Props) {
  if (!data.nodes.length) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400 text-sm">
        No flow data available yet.
      </div>
    );
  }

  const rechartData = {
    nodes: data.nodes.map((n) => ({ name: n.name })),
    links: data.links.map((l) => ({ source: l.source, target: l.target, value: l.value })),
  };

  return (
    <ResponsiveContainer width="100%" height={500}>
      <Sankey
        data={rechartData}
        nodePadding={20}
        margin={{ top: 10, right: 160, bottom: 10, left: 10 }}
        link={{ stroke: "#94a3b8", strokeOpacity: 0.4 }}
      >
        <Tooltip />
      </Sankey>
    </ResponsiveContainer>
  );
}
