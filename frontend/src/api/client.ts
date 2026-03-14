import type {
  StatsResponse,
  IncidentsListResponse,
  IncidentsParams,
} from "./types";

export async function fetchStats(): Promise<StatsResponse> {
  const res = await fetch("/api/stats");
  if (!res.ok) throw new Error(`Failed to fetch stats: ${res.status}`);
  return res.json();
}

export async function fetchIncidents(
  params: IncidentsParams = {},
): Promise<IncidentsListResponse> {
  const searchParams = new URLSearchParams();

  if (params.limit !== undefined) {
    searchParams.set("limit", String(params.limit));
  }
  if (params.offset !== undefined) {
    searchParams.set("offset", String(params.offset));
  }
  if (params.type) {
    searchParams.set("type", params.type);
  }

  const query = searchParams.toString();

  const res = await fetch(`/api/incidents${query ? `?${query}` : ""}`);
  if (!res.ok) throw new Error(`Failed to fetch incidents: ${res.status}`);
  return res.json();
}
