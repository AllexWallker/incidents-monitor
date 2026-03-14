import { Chart } from "react-google-charts";
import type { StatsResponse } from "../../api/types";
import { secondsToMMSS } from "../../helpers";

type ResponseTimeChartProps = {
  data: StatsResponse;
}

export const PerformanceChart = ({ data }: ResponseTimeChartProps) => {
  const chartData = [
    ["Incident Type", "Avg Response Time (s)", { role: "annotation" }],
    ...Object.entries(data.avg_response_time_by_type).map(([type, avg]) => [
      type,
      avg,
      secondsToMMSS(avg),
    ]),
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-base font-semibold text-gray-700 mb-4">
        Avg Response Time by Type
      </h2>
      <Chart
        chartType="ColumnChart"
        data={chartData}
        width="100%"
        height="300px"
        options={{
          legend: { position: "none" },
          vAxis: { title: "Seconds" },
          annotations: { alwaysOutside: true },
          colors: ["#3b82f6"],
          chartArea: { width: "70%", height: "75%" },
        }}
      />
    </div>
  );
}
