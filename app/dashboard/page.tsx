"use client";

import { useEffect, useState } from "react";
import { fetchQueries, fetchRuns } from "@/lib/api";
import { RunResponse } from "@/types/run";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { MetricsSummary } from "@/components/MetricsSummary";
import { QueryChart } from "@/components/QueryChart";
import { ScoreTable } from "@/components/ScoreTable";
import { RunCards } from "@/components/RunCards";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function DashboardPage() {
  const [dataByQuery, setDataByQuery] = useState<Record<string, RunResponse[]>>({});
  const [queries, setQueries] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const providerColors: Record<string, string> = {
    openai: "bg-blue-100 text-blue-700",
    mistralai: "bg-purple-100 text-purple-700",
    google_genai: "bg-green-100 text-green-700",
    anthropic: "bg-orange-100 text-orange-700",
  };

  useEffect(() => {
    const load = async () => {
      try {
        const realQueries = await fetchQueries();
        if (!Array.isArray(realQueries)) {
          console.error("Expected array from backend, got:", realQueries);
          return;
        }
        setQueries(realQueries);

        const results: Record<string, RunResponse[]> = {};
        const runsPerQuery = await Promise.all(
          realQueries.map(async (q) => ({
            query: q,
            runs: await fetchRuns(undefined, undefined, q),
          }))
        );
        runsPerQuery.forEach(({ query, runs }) => (results[query] = runs));
        setDataByQuery(results);
      } catch (err) {
        console.error("Failed loading dashboard data:", err);
      }
      setLoading(false);
    };
    load();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-12">
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
        Evaluation Results
      </h1>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-600 border-opacity-70"></div>
        </div>
      ) : queries.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No queries available.</p>
      ) : (
        queries.map((query) => {
          const runs = dataByQuery[query] || [];

          const totalLatency = runs.reduce((s, r) => s + (r.metrics.latency_ms ?? 0), 0);
          const totalCost = runs.reduce((s, r) => s + (r.metrics.research_costs ?? 0), 0);
          const totalSources = runs.reduce((s, r) => s + (r.metrics.num_sources ?? 0), 0);
          const totalImages = runs.reduce((s, r) => s + (r.metrics.num_images ?? 0), 0);

          const summary = {
            avgLatency: totalLatency / (runs.length || 1),
            avgCost: totalCost / (runs.length || 1),
            avgSources: totalSources / (runs.length || 1),
            avgImages: totalImages / (runs.length || 1),
          };

          const chartData = {
            labels: runs.map((run) => `${run.provider} - ${run.model}`),
            datasets: [
              {
                label: "Latency (ms)",
                data: runs.map((r) => r.metrics.latency_ms ?? 0),
                backgroundColor: "rgba(59, 130, 246, 0.7)",
              },
              {
                label: "Research Cost ($)",
                data: runs.map((r) => r.metrics.research_costs ?? 0),
                backgroundColor: "rgba(16, 185, 129, 0.7)",
              },
              {
                label: "Number of Sources",
                data: runs.map((r) => r.metrics.num_sources ?? 0),
                backgroundColor: "rgba(224, 17, 145, 0.7)",
              },
              {
                label: "Number of Images",
                data: runs.map((r) => r.metrics.num_images ?? 0),
                backgroundColor: "rgba(236, 6, 25, 0.7)",
              },
            ],
          };

          const chartOptions = {
            responsive: true,
            plugins: {
              legend: { position: "top" as const },
              title: { display: true, text: `Comparison for "${query}"` },
            },
            scales: {
              x: { stacked: false },
              y: { beginAtZero: true },
            },
          };

          return (
            <div key={query} className="bg-white shadow rounded-xl p-6 space-y-6">
              <h2 className="text-xl font-semibold capitalize">{query}</h2>
              {runs.length > 0 && <MetricsSummary summary={summary} />}
              {runs.length === 0 ? (
                <p className="text-gray-500">No data available for this query.</p>
              ) : (
                <QueryChart query={query} chartData={chartData} chartOptions={chartOptions} />
              )}
              {runs.length > 0 && (
                <ScoreTable runs={runs} providerColors={providerColors} />
              )}
              <RunCards runs={runs} providerColors={providerColors} />
            </div>
          );
        })
      )}
    </div>
  );
}
