"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";
import api from "@/lib/api";
import { CommonPath } from "@/types";
import TopPaths from "@/components/TopPaths";

export default function AnalysisPage() {
  const router = useRouter();
  const [paths, setPaths] = useState<CommonPath[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    api.get<CommonPath[]>("/analysis/paths?top_n=15")
      .then((r) => setPaths(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) return <div className="text-gray-500 mt-10 text-center">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Common Conversion Paths</h1>
      <p className="text-sm text-gray-500 mb-4">
        Top paths taken by users across all sessions, ranked by frequency.
      </p>
      <TopPaths paths={paths} />
    </div>
  );
}
