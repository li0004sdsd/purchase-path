import { CommonPath } from "@/types";

interface Props {
  paths: CommonPath[];
}

export default function TopPaths({ paths }: Props) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="px-4 py-2 text-left">Path</th>
            <th className="px-4 py-2 text-left">Count</th>
            <th className="px-4 py-2 text-left">Rate</th>
          </tr>
        </thead>
        <tbody>
          {paths.map((p, i) => (
            <tr key={i} className="border-t border-gray-100">
              <td className="px-4 py-2 text-xs font-mono text-gray-700">
                {p.path.join(" → ")}
              </td>
              <td className="px-4 py-2">{p.count}</td>
              <td className="px-4 py-2">
                <span className="text-green-600 font-medium">
                  {(p.conversion_rate * 100).toFixed(1)}%
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {paths.length === 0 && (
        <p className="text-gray-400 text-sm text-center py-6">No path data yet.</p>
      )}
    </div>
  );
}
