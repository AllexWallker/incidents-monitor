import { describe, it, expect, vi, beforeEach } from "vitest";
import { fetchStats, fetchIncidents } from "./client";

const mockFetch = vi.fn();
vi.stubGlobal("fetch", mockFetch);

function mockOkResponse(body: unknown) {
  return Promise.resolve({
    ok: true,
    json: () => Promise.resolve(body),
  });
}

function mockErrorResponse(status: number) {
  return Promise.resolve({ ok: false, status });
}

beforeEach(() => {
  mockFetch.mockReset();
});

describe("fetchStats", () => {
  it("calls /api/stats and returns json", async () => {
    const payload = { total_incidents: 10, avg_call_answer_time: 5, avg_response_time_by_type: {} };
    mockFetch.mockReturnValue(mockOkResponse(payload));

    const result = await fetchStats();

    expect(mockFetch).toHaveBeenCalledWith("/api/stats");
    expect(result).toEqual(payload);
  });

  it("throws on non-ok response", async () => {
    mockFetch.mockReturnValue(mockErrorResponse(500));
    await expect(fetchStats()).rejects.toThrow("Failed to fetch stats: 500");
  });
});

describe("fetchIncidents", () => {
  it("calls /api/incidents with no query string when no params given", async () => {
    mockFetch.mockReturnValue(mockOkResponse({ incidents: [], total: 0, limit: 25, offset: 0 }));

    await fetchIncidents();

    expect(mockFetch).toHaveBeenCalledWith("/api/incidents");
  });

  it("includes limit and offset in query string", async () => {
    mockFetch.mockReturnValue(mockOkResponse({ incidents: [], total: 0, limit: 25, offset: 25 }));

    await fetchIncidents({ limit: 25, offset: 25 });

    expect(mockFetch).toHaveBeenCalledWith("/api/incidents?limit=25&offset=25");
  });

  it("includes type filter when provided", async () => {
    mockFetch.mockReturnValue(mockOkResponse({ incidents: [], total: 0, limit: 25, offset: 0 }));

    await fetchIncidents({ type: "Fire" });

    expect(mockFetch).toHaveBeenCalledWith("/api/incidents?type=Fire");
  });

  it("omits type from query string when undefined", async () => {
    mockFetch.mockReturnValue(mockOkResponse({ incidents: [], total: 0, limit: 25, offset: 0 }));

    await fetchIncidents({ limit: 25, type: undefined });

    expect(mockFetch).toHaveBeenCalledWith("/api/incidents?limit=25");
  });

  it("throws on non-ok response", async () => {
    mockFetch.mockReturnValue(mockErrorResponse(404));
    await expect(fetchIncidents()).rejects.toThrow("Failed to fetch incidents: 404");
  });
});
