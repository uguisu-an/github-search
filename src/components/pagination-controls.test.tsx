import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PaginationControls } from "./pagination-controls";

const mockPush = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
  useSearchParams: () => new URLSearchParams("q=react&page=2"),
}));

describe("PaginationControls", () => {
  it("totalPagesが1以下なら何も表示しない", () => {
    const { container } = render(
      <PaginationControls currentPage={1} totalPages={1} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("現在ページと総ページ数が表示される", () => {
    render(<PaginationControls currentPage={2} totalPages={5} />);
    expect(screen.getByText("2 / 5")).toBeInTheDocument();
  });

  it("1ページ目では「前へ」が無効", () => {
    render(<PaginationControls currentPage={1} totalPages={5} />);
    expect(screen.getByRole("button", { name: "前へ" })).toBeDisabled();
  });

  it("最終ページでは「次へ」が無効", () => {
    render(<PaginationControls currentPage={5} totalPages={5} />);
    expect(screen.getByRole("button", { name: "次へ" })).toBeDisabled();
  });

  it("「次へ」クリックでページが進む", async () => {
    const user = userEvent.setup();
    render(<PaginationControls currentPage={2} totalPages={5} />);

    await user.click(screen.getByRole("button", { name: "次へ" }));

    expect(mockPush).toHaveBeenCalledWith("?q=react&page=3");
  });

  it("「前へ」クリックでページが戻る", async () => {
    const user = userEvent.setup();
    render(<PaginationControls currentPage={2} totalPages={5} />);

    await user.click(screen.getByRole("button", { name: "前へ" }));

    expect(mockPush).toHaveBeenCalledWith("?q=react&page=1");
  });
});
