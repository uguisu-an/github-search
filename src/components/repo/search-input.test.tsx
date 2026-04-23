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
      screen.getByRole("textbox", { name: "検索キーワード" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "検索" })).toBeInTheDocument();
  });

  it("フォーム送信でURLが更新される", async () => {
    const user = userEvent.setup();
    render(<SearchInput />);

    await user.type(
      screen.getByRole("textbox", { name: "検索キーワード" }),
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
      screen.getByRole("textbox", { name: "検索キーワード" }),
      "   ",
    );
    await user.click(screen.getByRole("button", { name: "検索" }));

    expect(mockPush).not.toHaveBeenCalled();
  });
});
