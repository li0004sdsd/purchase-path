"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";
import api from "@/lib/api";
import { PathEventCreate, PathEventOut } from "@/types";

const EVENT_TYPES = ["page_view", "search", "product_view", "add_to_cart", "checkout", "purchase"];

export default function IngestPage() {
  const router = useRouter();
  const [sessionId, setSessionId] = useState("");
  const [eventType, setEventType] = useState("page_view");
  const [page, setPage] = useState("");
  const [productId, setProductId] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [recent, setRecent] = useState<PathEventOut[]>([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!isLoggedIn()) { router.push("/login"); return; }
    fetchRecent();
  }, [router]);

  async function fetchRecent() {
    try {
      const r = await api.get<PathEventOut[]>("/events/?limit=20");
      setRecent(r.data);
    } catch {}
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload: PathEventCreate = {
      session_id: sessionId,
      event_type: eventType,
      page,
      product_id: productId || undefined,
      search_query: searchQuery || undefined,
    };
    try {
      await api.post("/events/", payload);
      setMsg("Event recorded.");
      setPage(""); setProductId(""); setSearchQuery("");
      fetchRecent();
    } catch {
      setMsg("Error recording event.");
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Ingest Path Event</h1>
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-4 mb-8">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Session ID</label>
            <input
              value={sessionId}
              onChange={(e) => setSessionId(e.target.value)}
              required
              placeholder="session-abc123"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Event Type</label>
            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {EVENT_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Page</label>
            <input
              value={page}
              onChange={(e) => setPage(e.target.value)}
              required
              placeholder="/home"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product ID</label>
            <input
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              placeholder="optional"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Search Query</label>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="optional"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        {msg && <p className="text-sm text-blue-600">{msg}</p>}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Record Event
        </button>
      </form>

      <h2 className="text-lg font-semibold text-gray-700 mb-3">Recent Events</h2>
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              {["Session", "Type", "Page", "Timestamp"].map((h) => (
                <th key={h} className="px-4 py-2 text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recent.map((e) => (
              <tr key={e.id} className="border-t border-gray-100">
                <td className="px-4 py-2 font-mono text-xs">{e.session_id}</td>
                <td className="px-4 py-2">
                  <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs">{e.event_type}</span>
                </td>
                <td className="px-4 py-2">{e.page}</td>
                <td className="px-4 py-2 text-gray-400">{new Date(e.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {recent.length === 0 && (
          <p className="text-gray-400 text-sm text-center py-6">No events yet.</p>
        )}
      </div>
    </div>
  );
}
