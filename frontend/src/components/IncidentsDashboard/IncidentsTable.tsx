import type { IncidentsListResponse } from "../../api/types";

const SEVERITY_BADGE: Record<string, string> = {
  Low: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  High: "bg-orange-100 text-orange-700",
  Critical: "bg-red-100 text-red-700",
};

const TYPE_BADGE: Record<string, string> = {
  Fire: "bg-red-50 text-red-600",
  Medical: "bg-blue-50 text-blue-600",
  Police: "bg-indigo-50 text-indigo-600",
  Traffic: "bg-gray-100 text-gray-600",
};

interface IncidentsTableProps {
  data: IncidentsListResponse;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export const IncidentsTable = ({
  data,
  page,
  pageSize,
  onPageChange,
}: IncidentsTableProps) => {
  const totalPages = Math.ceil(data.total / pageSize);

  return (
    <div>
      <div className="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
        <table className="min-w-full divide-y divide-gray-100 bg-white text-sm">
          <thead className="bg-gray-50">
            <tr>
              {[
                "Timestamp",
                "Type",
                "Severity",
                "Response Time",
                "Call Answer Time",
                "AI Summary",
              ].map((header) => (
                <th
                  key={header}
                  className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {data.incidents.map((inc, i) => (
              <tr
                key={inc.id}
                className={i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}
              >
                <td className="px-4 py-3 whitespace-nowrap text-gray-600">
                  {new Date(inc.timestamp).toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${TYPE_BADGE[inc.type] ?? ""}`}
                  >
                    {inc.type}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${SEVERITY_BADGE[inc.severity] ?? ""}`}
                  >
                    {inc.severity}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-700">
                  {inc.response_time_seconds}s
                </td>
                <td className="px-4 py-3 text-gray-700">
                  {inc.call_answer_time_seconds}s
                </td>
                <td className="px-4 py-3 text-gray-500 max-w-md">
                  {inc.ai_summary}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-4 text-sm text-gray-600">
        <span>
          {data.total} total · showing {data.total === 0 ? 0 : data.offset + 1}-
          {data.offset + data.incidents.length}
        </span>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page === 0}
            className="px-3 py-1.5 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <span>
            Page {page + 1} of {totalPages}
          </span>
          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page + 1 >= totalPages}
            className="px-3 py-1.5 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
