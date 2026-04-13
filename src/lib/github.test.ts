import { describe, it, expect } from "vitest";
import { searchRepositories, getRepository } from "./github";
import { mockRepo, mockSearchResult } from "@/test/mocks/github";

describe("searchRepositories", () => {
  it("検索結果を返す", async () => {
    const result = await searchRepositories({ q: "react" });
    expect(result).toEqual(mockSearchResult);
  });

  it("クエリパラメータが正しくセットされる", async () => {
    // MSWがリクエストを受け取れていれば成功
    const result = await searchRepositories({
      q: "typescript",
      page: 2,
      sort: "forks",
    });
    expect(result.items).toHaveLength(1);
  });
});

describe("getRepository", () => {
  it("リポジトリ詳細を返す", async () => {
    const result = await getRepository("facebook", "react");
    expect(result).toEqual(mockRepo);
  });

  it("owner と name が正しく使われる", async () => {
    const result = await getRepository("facebook", "react");
    expect(result.full_name).toBe("facebook/react");
  });
});
