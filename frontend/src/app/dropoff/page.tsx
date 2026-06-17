"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";
import api from "@/lib/api";
import { DropoffStep } from "@/types";
import DropoffChart from "@/components/DropoffChart";

export default function DropoffPage() {
  const router = useRouter();
  const [data, setData] = useState<DropoffStep[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    api.get<DropoffStep[]>("/analysis/dropoff")
      .then((r) => setData(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) return <div className="text-gray-500 mt-10 text-center">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Drop-off Analysis</h1>
      <p className="text-sm text-gray-500 mb-6">
        Pages where users abandon before completing a purchase. Red = high drop-off (&gt;50%), orange = medium, green = low.
      </p>
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <DropoffChart data={data} />
      </div>
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              {["Page", "Sessions Entered", "Sessions Exited", "Drop-off Rate"].map((h) => (
                <th key={h} className="px-4 py-2 text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((d, i) => (
              <tr key={i} className="border-t border-gray-100">
                <td className="px-4 py-2 font-medium">{d.page}</td>
                <td className="px-4 py-2">{d.entered}</td>
                <td className="px-4 py-2">{d.exited}</td>
                <td className="px-4 py-2">
                  <span
                    className={`font-medium ${
                      d.dropoff_rate > 0.5 ? "text-red-500" : d.dropoff_rate > 0.25 ? "text-orange-500" : "text-green-600"
                    }`}
                  >
                    {(d.dropoff_rate * 100).toFixed(1)}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {data.length === 0 && (
          <p className="text-gray-400 text-sm text-center py-6">No data yet.</p>
        )}
      </div>
    </div>
  );
}
