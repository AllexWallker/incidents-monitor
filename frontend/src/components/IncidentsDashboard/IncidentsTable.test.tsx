import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { IncidentsTable } from "./IncidentsTable";
import type { IncidentsListResponse } from "../../api/types";

function makeData(overrides: Partial<IncidentsListResponse> = {}): IncidentsListResponse {
  return {
    total: 100,
    limit: 25,
    offset: 0,
    incidents: [
      {
        id: "1",
        timestamp: "2024-01-15T10:30:00",
        type: "Fire",
        severity: "Critical",
        response_time_seconds: 120,
        call_answer_time_seconds: 15,
        ai_summary: "House fire reported",
      },
      {
        id: "2",
        timestamp: "2024-01-15T11:00:00",
        type: "Medical",
        severity: "Low",
        response_time_seconds: 300,
        call_answer_time_seconds: 8,
        ai_summary: "Minor injury",
      },
    ],
    ...overrides,
  };
}

describe("IncidentsTable", () => {
  describe("summary line", () => {
    it("shows total count and current range", () => {
      render(<IncidentsTable data={makeData({ offset: 0 })} page={0} pageSize={25} onPageChange={vi.fn()} />);
      expect(screen.getByText(/100 total · showing 1-2/)).toBeInTheDocument();
    });

    it("shows 0 when total is 0", () => {
      render(
        <IncidentsTable
          data={makeData({ total: 0, incidents: [], offset: 0 })}
          page={0}
          pageSize={25}
          onPageChange={vi.fn()}
        />,
      );
      expect(screen.getByText(/0 total · showing 0/)).toBeInTheDocument();
    });
  });

  describe("pagination controls", () => {
    it("disables Previous on the first page", () => {
      render(<IncidentsTable data={makeData()} page={0} pageSize={25} onPageChange={vi.fn()} />);
      expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    });

    it("disables Next on the last page", () => {
      // total=25, pageSize=25 → 1 page total, so page 0 is the last
      render(
        <IncidentsTable data={makeData({ total: 25 })} page={0} pageSize={25} onPageChange={vi.fn()} />,
      );
      expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
    });

    it("enables both buttons on a middle page", () => {
      render(<IncidentsTable data={makeData({ total: 100, offset: 25 })} page={1} pageSize={25} onPageChange={vi.fn()} />);
      expect(screen.getByRole("button", { name: "Previous" })).not.toBeDisabled();
      expect(screen.getByRole("button", { name: "Next" })).not.toBeDisabled();
    });

    it("calls onPageChange with page-1 when Previous is clicked", async () => {
      const onPageChange = vi.fn();
      render(
        <IncidentsTable data={makeData({ total: 100, offset: 25 })} page={1} pageSize={25} onPageChange={onPageChange} />,
      );
      await userEvent.click(screen.getByRole("button", { name: "Previous" }));
      expect(onPageChange).toHaveBeenCalledWith(0);
    });

    it("calls onPageChange with page+1 when Next is clicked", async () => {
      const onPageChange = vi.fn();
      render(<IncidentsTable data={makeData({ total: 100 })} page={0} pageSize={25} onPageChange={onPageChange} />);
      await userEvent.click(screen.getByRole("button", { name: "Next" }));
      expect(onPageChange).toHaveBeenCalledWith(1);
    });
  });

  describe("severity badges", () => {
    it.each([
      ["Critical", "bg-red-100"],
      ["Low", "bg-green-100"],
    ] as const)("%s severity has correct background class", (severity, expectedClass) => {
      const data = makeData({
        incidents: [
          {
            id: "1",
            timestamp: "2024-01-01T00:00:00",
            type: "Fire",
            severity,
            response_time_seconds: 60,
            call_answer_time_seconds: 5,
            ai_summary: "",
          },
        ],
      });
      render(<IncidentsTable data={data} page={0} pageSize={25} onPageChange={vi.fn()} />);
      expect(screen.getByText(severity)).toHaveClass(expectedClass);
    });
  });

  describe("type badges", () => {
    it.each([
      ["Fire", "bg-red-50"],
      ["Medical", "bg-blue-50"],
      ["Police", "bg-indigo-50"],
      ["Traffic", "bg-gray-100"],
    ] as const)("%s type has correct background class", (type, expectedClass) => {
      const data = makeData({
        incidents: [
          {
            id: "1",
            timestamp: "2024-01-01T00:00:00",
            type,
            severity: "Low",
            response_time_seconds: 60,
            call_answer_time_seconds: 5,
            ai_summary: "",
          },
        ],
      });
      render(<IncidentsTable data={data} page={0} pageSize={25} onPageChange={vi.fn()} />);
      expect(screen.getByText(type)).toHaveClass(expectedClass);
    });
  });
});
