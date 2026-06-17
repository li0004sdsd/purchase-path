"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";
import api from "@/lib/api";
import { AnalysisSummary } from "@/types";

export default function HomePage() {
  const router = useRouter();
  const [summary, setSummary] = useState<AnalysisSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn()) {
      router.push("/login");
      return;
    }
    api.get<AnalysisSummary>("/analysis/summary")
      .then((r) => setSummary(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return <div className="text-gray-500 mt-10 text-center">Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Purchase Path Dashboard</h1>
      {summary && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { label: "Total Sessions", value: summary.total_sessions },
            { label: "Converted Sessions", value: summary.converted_sessions },
            {
              label: "Conversion Rate",
              value: (summary.conversion_rate * 100).toFixed(1) + "%",
            },
            { label: "Avg Path Length", value: summary.avg_path_length.toFixed(1) },
            {
              label: "Avg Time to Convert",
              value: summary.avg_time_to_convert_seconds.toFixed(0) + "s",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl shadow p-5 flex flex-col gap-1"
            >
              <span className="text-sm text-gray-500">{stat.label}</span>
              <span className="text-2xl font-bold text-gray-800">{stat.value}</span>
            </div>
          ))}
        </div>
      )}
      {!summary && (
        <p className="text-gray-500">No data yet. Start ingesting events.</p>
      )}
    </div>
  );
}
