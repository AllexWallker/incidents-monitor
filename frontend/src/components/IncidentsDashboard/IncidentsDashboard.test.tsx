import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import IncidentsDashboard from "./index";
import * as useIncidentsModule from "../../hooks/useIncidents";
import type { IncidentsListResponse } from "../../api/types";

vi.mock("../../hooks/useIncidents");

const mockUseIncidents = vi.mocked(useIncidentsModule.useIncidents);

function makeResponse(overrides: Partial<IncidentsListResponse> = {}): IncidentsListResponse {
  return {
    total: 75,
    limit: 25,
    offset: 0,
    incidents: [
      {
        id: "1",
        timestamp: "2024-06-01T09:00:00",
        type: "Fire",
        severity: "High",
        response_time_seconds: 90,
        call_answer_time_seconds: 10,
        ai_summary: "Test incident",
      },
    ],
    ...overrides,
  };
}

beforeEach(() => {
  mockUseIncidents.mockReturnValue({
    data: makeResponse(),
    isLoading: false,
    isError: false,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as any);
});

describe("IncidentsDashboard", () => {
  it("resets page to 0 when the type filter changes", async () => {
    // Track the params passed to useIncidents on each render
    const calls: Parameters<typeof useIncidentsModule.useIncidents>[] = [];
    mockUseIncidents.mockImplementation((params) => {
      calls.push([params]);
      return { data: makeResponse(), isLoading: false, isError: false } as ReturnType<
        typeof useIncidentsModule.useIncidents
      >;
    });

    render(<IncidentsDashboard />);

    // Navigate to page 1
    await userEvent.click(screen.getByRole("button", { name: "Next" }));

    // Verify the hook received offset=25 (page 1)
    const pageOneCall = calls[calls.length - 1][0];
    expect(pageOneCall?.offset).toBe(25);

    // Change type filter — should reset page
    await userEvent.click(screen.getByRole("button", { name: "Fire" }));

    // Verify the hook received offset=0 and the new type
    const afterFilterCall = calls[calls.length - 1][0];
    expect(afterFilterCall?.offset).toBe(0);
    expect(afterFilterCall?.type).toBe("Fire");
  });

  it("shows loading skeleton while data is loading and no cached data exists", () => {
    mockUseIncidents.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any);

    const { container } = render(<IncidentsDashboard />);

    expect(container.querySelector(".animate-pulse")).toBeInTheDocument();
  });

  it("shows error message on fetch failure", () => {
    mockUseIncidents.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any);

    render(<IncidentsDashboard />);

    expect(screen.getByText("Failed to load incidents.")).toBeInTheDocument();
  });
});
