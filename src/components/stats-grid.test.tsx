import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatsGrid } from "./stats-grid";
import { mockRepo } from "@/test/mocks/github";

describe("StatsGrid", () => {
  it("4つの統計項目が表示される", () => {
    render(<StatsGrid repo={mockRepo} />);
    expect(screen.getByText("Star数")).toBeInTheDocument();
    expect(screen.getByText("Watcher数")).toBeInTheDocument();
    expect(screen.getByText("Fork数")).toBeInTheDocument();
    expect(screen.getByText("Issue数")).toBeInTheDocument();
  });

  it("数値がカンマ区切りで表示される", () => {
    render(<StatsGrid repo={mockRepo} />);
    // 220000 → "220,000"
    expect(screen.getAllByText("220,000")).toHaveLength(2); // stars と watchers
    expect(screen.getByText("45,000")).toBeInTheDocument();
    expect(screen.getByText("800")).toBeInTheDocument();
  });
});
