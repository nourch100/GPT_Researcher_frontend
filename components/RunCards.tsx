import { useState } from "react";

export function RunCards({ runs, providerColors }: any) {
  const [expandedReports, setExpandedReports] = useState<Set<number>>(new Set());
  const [expandedCitations, setExpandedCitations] = useState<Set<number>>(new Set());

  const toggle = (type: "report" | "citation", idx: number) => {
    const setter = type === "report" ? setExpandedReports : setExpandedCitations;
    setter((prev) => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {runs.map((run: any, i: number) => (
        <div key={i} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-5 space-y-4 border">
          <div className="flex items-center justify-between pb-2 border-b border-gray-200">
            <h3 className="font-bold text-lg text-gray-800">{run.model}</h3>
            <span
              className={`text-xs font-medium px-2 py-1 rounded-full ${
                providerColors[run.provider] || "bg-gray-100 text-gray-700"
              }`}
            >
              {run.provider}
            </span>
          </div>
          <div>
            <span className="font-semibold text-sm text-gray-700">Report:</span>
            <p className="text-sm text-gray-600 mt-1 leading-relaxed">
              {expandedReports.has(i)
                ? run.report
                : `${run.report.slice(0, 150)}...`}
              <button
                className="text-blue-600 ml-2 underline text-xs"
                onClick={() => toggle("report", i)}
              >
                {expandedReports.has(i) ? "Read less" : "Read more"}
              </button>
            </p>
          </div>
          <div>
            <span className="font-semibold text-sm text-gray-700">Citations:</span>
            {run.citations?.length ? (
              <>
                <ul className="list-disc ml-4 mt-2 space-y-1 text-sm text-gray-700">
                  {(expandedCitations.has(i)
                    ? run.citations
                    : run.citations.slice(0, 3)
                  ).map((c: any, idx: number) => (
                    <li key={idx} className="break-words">
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline hover:text-blue-800"
                      >
                        {c.url}
                      </a>
                    </li>
                  ))}
                </ul>
                {run.citations.length > 3 && (
                  <button
                    className="text-blue-600 mt-2 underline text-xs hover:text-blue-800"
                    onClick={() => toggle("citation", i)}
                  >
                    {expandedCitations.has(i)
                      ? "Show less"
                      : `Show all (${run.citations.length})`}
                  </button>
                )}
              </>
            ) : (
              <p className="text-gray-400 text-sm mt-1">–</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
