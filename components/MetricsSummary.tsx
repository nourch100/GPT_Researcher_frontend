import React from "react";

export function MetricsSummary({ summary }: { summary: any }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
      <div className="p-4 bg-blue-50 rounded-lg text-center">
        <p className="text-sm text-gray-600">Avg Latency</p>
        <p className="text-lg font-bold text-blue-700">
          {Math.round(summary.avgLatency)} ms
        </p>
      </div>
      <div className="p-4 bg-green-50 rounded-lg text-center">
        <p className="text-sm text-gray-600">Avg Cost</p>
        <p className="text-lg font-bold text-green-700">
          ${summary.avgCost.toFixed(4)}
        </p>
      </div>
      <div className="p-4 bg-pink-50 rounded-lg text-center">
        <p className="text-sm text-gray-600">Avg Sources</p>
        <p className="text-lg font-bold text-pink-700">
            {Math.round(summary.avgSources)}
        </p>
        </div>
        <div className="p-4 bg-purple-50 rounded-lg text-center">
        <p className="text-sm text-gray-600">Avg Images</p>
        <p className="text-lg font-bold text-purple-700">
            {Math.round(summary.avgImages)}
        </p>
        </div>
    </div>
  );
}
