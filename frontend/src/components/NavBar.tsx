"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { logout } from "@/lib/auth";

export default function NavBar() {
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/login");
  }

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex items-center justify-between">
      <Link href="/" className="text-lg font-bold tracking-wide">
        PathAnalytics
      </Link>
      <div className="flex gap-4 text-sm">
        <Link href="/ingest" className="hover:text-blue-300">Ingest</Link>
        <Link href="/analysis" className="hover:text-blue-300">Analysis</Link>
        <Link href="/dropoff" className="hover:text-blue-300">Drop-off</Link>
        <Link href="/visualization" className="hover:text-blue-300">Visualization</Link>
        <button onClick={handleLogout} className="hover:text-red-300">Logout</button>
      </div>
    </nav>
  );
}
