import { StatCard } from "./StatCard";
import { secondsToMMSS } from "../../helpers";
import type { StatsResponse } from "../../api/types";

type KPICardsProps = {
  data: StatsResponse;
}

export const KPICards = ({ data }: KPICardsProps) => {
  return (
    <div className="h-70 grid grid-cols-3 gap-4">
      <StatCard label="Avg Response Time" value={secondsToMMSS(data.avg_response_time)} />
      <StatCard
        label="Avg Call Answer Time"
        value={`${data.avg_call_answer_time}s`}
      />
      <StatCard
        label="Total Incidents"
        value={data.total_incidents.toLocaleString()}
      />
    </div>
  );
};
