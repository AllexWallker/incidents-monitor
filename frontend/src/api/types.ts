export type IncidentType = "Fire" | "Medical" | "Police" | "Traffic";
export type Severity = "Low" | "Medium" | "High" | "Critical";

export type StatsResponse = {
  total_incidents: number;
  avg_response_time: number;
  avg_call_answer_time: number;
  avg_response_time_by_type: Record<IncidentType, number>;
};

export type Incident = {
  id: string;
  timestamp: string;
  type: IncidentType;
  severity: Severity;
  response_time_seconds: number;
  call_answer_time_seconds: number;
  ai_summary: string;
};

export type IncidentsListResponse = {
  total: number;
  limit: number;
  offset: number;
  incidents: Incident[];
};

export type IncidentsParams = {
  limit?: number;
  offset?: number;
  type?: IncidentType;
};
