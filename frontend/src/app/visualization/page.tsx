"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";
import api from "@/lib/api";
import { SankeyData, CommonPath } from "@/types";
import SankeyChart from "@/components/SankeyChart";
import TopPaths from "@/components/TopPaths";

export default function VisualizationPage() {
  const router = useRouter();
  const [sankeyData, setSankeyData] = useState<SankeyData>({ nodes: [], links: [] });
  const [topPaths, setTopPaths] = useState<CommonPath[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    Promise.all([
      api.get<SankeyData>("/analysis/sankey"),
      api.get<CommonPath[]>("/analysis/paths?top_n=5"),
    ])
      .then(([s, p]) => {
        setSankeyData(s.data);
        setTopPaths(p.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) return <div className="text-gray-500 mt-10 text-center">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Path Visualization</h1>
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">User Flow (Sankey Diagram)</h2>
        <SankeyChart data={sankeyData} />
      </div>
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Top 5 Conversion Paths</h2>
      <TopPaths paths={topPaths} />
    </div>
  );
}
