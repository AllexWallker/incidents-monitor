import { useStats } from "../../hooks/useStats";
import { KPICards } from "./KPICards";
import { PerformanceChart } from "./PerformanceChart";

const StatsDashboard = () => {
  const {
    data: stats,
    isLoading: statsLoading,
    isError: statsError,
  } = useStats();

  return (
    <section>
      {statsLoading && (
        <div className="h-60 grid grid-cols-3 gap-4">
          <div className="bg-gray-100 rounded-xl animate-pulse" />
          <div className="bg-gray-100 rounded-xl animate-pulse" />
          <div className="bg-gray-100 rounded-xl animate-pulse" />
        </div>
      )}
      {statsError && (
        <div className="text-red-600 border border-red-200 rounded-xl px-4 py-3 bg-red-50">
          Failed to load stats.
        </div>
      )}
      {stats && (
        <div className="flex flex-col gap-6">
          <KPICards data={stats} />
          <PerformanceChart data={stats} />
        </div>
      )}
    </section>
  );
};

export default StatsDashboard;