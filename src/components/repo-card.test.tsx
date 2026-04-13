import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { RepoCard } from "./repo-card";
import { mockRepo } from "@/test/mocks/github";

vi.mock("next/image", () => ({
  default: ({ src, alt }: { src: string; alt: string }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} />
  ),
}));

describe("RepoCard", () => {
  it("リポジトリ名が表示される", () => {
    render(<RepoCard repo={mockRepo} />);
    expect(screen.getByText("facebook/react")).toBeInTheDocument();
  });

  it("言語バッジが表示される", () => {
    render(<RepoCard repo={mockRepo} />);
    expect(screen.getByText("JavaScript")).toBeInTheDocument();
  });

  it("言語がnullの場合バッジが表示されない", () => {
    render(<RepoCard repo={{ ...mockRepo, language: null }} />);
    expect(screen.queryByRole("badge")).not.toBeInTheDocument();
  });

  it("詳細ページへのリンクが正しい", () => {
    render(<RepoCard repo={mockRepo} />);
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/repo/facebook/react",
    );
  });

  it("アバター画像が表示される", () => {
    render(<RepoCard repo={mockRepo} />);
    expect(screen.getByAltText("facebook")).toBeInTheDocument();
  });
});
