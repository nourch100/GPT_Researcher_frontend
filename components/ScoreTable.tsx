export function ScoreTable({ runs, providerColors }: any) {
  return (
    <div className="overflow-x-auto mt-6">
      <table className="min-w-full border border-gray-200 rounded-lg">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-2 border">Provider</th>
            <th className="px-4 py-2 border">Model</th>
            <th className="px-4 py-2 border">Latency</th>
            <th className="px-4 py-2 border">Cost</th>
            <th className="px-4 py-2 border">Sources</th>
            <th className="px-4 py-2 border">Images</th>
            <th className="px-4 py-2 border">Errors</th>
          </tr>
        </thead>
        <tbody>
          {runs.map((r: any, idx: number) => (
            <tr key={idx} className="hover:bg-gray-50">
              <td className="px-4 py-2 border font-medium">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    providerColors[r.provider] ||
                    "bg-gray-100 text-gray-700"
                  }`}
                >
                  {r.provider}
                </span>
              </td>
              <td className="px-4 py-2 border">{r.model}</td>
              <td className="px-4 py-2 border">{r.metrics.latency_ms?.toFixed(0)} ms</td>
              <td className="px-4 py-2 border">${r.metrics.research_costs ?? 0}</td>
              <td className="px-4 py-2 border">{r.metrics.num_sources}</td>
              <td className="px-4 py-2 border">{r.metrics.num_images}</td>
              <td className="px-4 py-2 border text-red-500">{r.metrics.errors ?? "–"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
