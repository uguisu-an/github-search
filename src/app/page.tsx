import { Suspense } from "react";
import { SearchInput } from "@/components/search-input";
import { RepoList } from "@/components/repo-list";
import { searchRepositories } from "@/lib/github";

type Props = {
  searchParams: { q?: string; page?: string };
};

export default async function HomePage({ searchParams }: Props) {
  const { q, page } = await searchParams;
  const query = q ?? "";
  const currentPage = Number(page ?? "1");

  const result = query
    ? await searchRepositories({ q: query, page: currentPage })
    : null;

  return (
    <main className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <h1 className="text-2xl font-semibold">GitHub リポジトリ検索</h1>
      <Suspense>
        <SearchInput />
      </Suspense>
      {result && (
        <RepoList
          repos={result.items}
          totalCount={result.total_count}
          currentPage={currentPage}
        />
      )}
      {query && result?.items.length === 0 && (
        <p className="text-muted-foreground text-center">
          「{query}」に一致するリポジトリが見つかりませんでした
        </p>
      )}
    </main>
  );
}
