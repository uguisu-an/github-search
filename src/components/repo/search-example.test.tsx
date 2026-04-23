import { render, screen } from "@testing-library/react";
import { SearchExample } from "./search-example";

describe("SearchExample", () => {
  //   it("例が表示される", () => {
  //     render(<SearchExample example="facebook/react" />);
  //     expect(screen.getByText("facebook/react")).toBeInTheDocument();
  //   });

  it("リンクのURLが正しい", () => {
    render(<SearchExample example="facebook/react" />);
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "?q=facebook%2Freact",
    );
  });
});
