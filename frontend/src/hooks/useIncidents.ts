import { useQuery } from "@tanstack/react-query";
import { fetchIncidents } from "../api/client";
import type { IncidentsParams } from "../api/types";

export function useIncidents(params: IncidentsParams = {}) {
  return useQuery({
    queryKey: ["incidents", params],
    queryFn: () => fetchIncidents(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    placeholderData: (prev) => prev,
  });
}
