import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchInput } from "./search-input";

// Next.js のルーター系をモック
const mockPush = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
  useSearchParams: () => new URLSearchParams(),
}));

describe("SearchInput", () => {
  it("inputとボタンが表示される", () => {
    render(<SearchInput />);
    expect(
      screen.getByPlaceholderText("リポジトリ名を入力してください"),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "検索" })).toBeInTheDocument();
  });

  it("フォーム送信でURLが更新される", async () => {
    const user = userEvent.setup();
    render(<SearchInput />);

    await user.type(
      screen.getByPlaceholderText("リポジトリ名を入力してください"),
      "react",
    );
    await user.click(screen.getByRole("button", { name: "検索" }));

    expect(mockPush).toHaveBeenCalledWith("?q=react");
  });

  it("空文字では送信されない", async () => {
    const user = userEvent.setup();
    render(<SearchInput />);

    await user.click(screen.getByRole("button", { name: "検索" }));

    expect(mockPush).not.toHaveBeenCalled();
  });

  it("スペースのみでは送信されない", async () => {
    const user = userEvent.setup();
    render(<SearchInput />);

    await user.type(
      screen.getByPlaceholderText("リポジトリ名を入力してください"),
      "   ",
    );
    await user.click(screen.getByRole("button", { name: "検索" }));

    expect(mockPush).not.toHaveBeenCalled();
  });
});
