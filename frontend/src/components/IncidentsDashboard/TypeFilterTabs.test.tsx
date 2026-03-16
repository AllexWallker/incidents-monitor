import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TypeFilterTabs } from "./TypeFilterTabs";

describe("TypeFilterTabs", () => {
  it("renders all five filter buttons", () => {
    render(<TypeFilterTabs selected={undefined} onChange={vi.fn()} />);
    ["All", "Fire", "Medical", "Police", "Traffic"].forEach((label) => {
      expect(screen.getByRole("button", { name: label })).toBeInTheDocument();
    });
  });

  it("marks All as active when selected is undefined", () => {
    render(<TypeFilterTabs selected={undefined} onChange={vi.fn()} />);
    expect(screen.getByRole("button", { name: "All" })).toHaveClass("bg-blue-600");
    expect(screen.getByRole("button", { name: "Fire" })).not.toHaveClass("bg-blue-600");
  });

  it("marks the selected type as active", () => {
    render(<TypeFilterTabs selected="Medical" onChange={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Medical" })).toHaveClass("bg-blue-600");
    expect(screen.getByRole("button", { name: "All" })).not.toHaveClass("bg-blue-600");
  });

  it("calls onChange with the incident type when a type button is clicked", async () => {
    const onChange = vi.fn();
    render(<TypeFilterTabs selected={undefined} onChange={onChange} />);

    await userEvent.click(screen.getByRole("button", { name: "Police" }));

    expect(onChange).toHaveBeenCalledWith("Police");
  });

  it("calls onChange with undefined when All is clicked", async () => {
    const onChange = vi.fn();
    render(<TypeFilterTabs selected="Fire" onChange={onChange} />);

    await userEvent.click(screen.getByRole("button", { name: "All" }));

    expect(onChange).toHaveBeenCalledWith(undefined);
  });
});
