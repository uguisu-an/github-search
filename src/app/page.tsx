import { Suspense } from "react";
import { SearchInput } from "@/components/repo/search-input";
import { RepoList } from "@/components/repo/repo-list";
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
    <main className="w-full md:w-xl mx-auto px-4 py-8 space-y-6">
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
