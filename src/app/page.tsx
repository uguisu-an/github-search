import { Suspense } from "react";
import { SearchInput } from "@/components/repo/search-input";
import { RepoList } from "@/components/repo/repo-list";
import { searchRepositories } from "@/lib/github";
import Link from "next/link";

type Props = {
  searchParams: { q?: string; page?: string };
};

export default async function HomePage({ searchParams }: Props) {
  const { q, page } = await searchParams;
  const query = q ?? "";
  const currentPage = Number(page ?? "1");

  // 一般的なクエリで検索してるけど「リポジトリ名を入力してください」って書いてるのに合わせて検索対象を名前だけに絞った方がいいのか？
  const result = query
    ? await searchRepositories({ q: query, page: currentPage })
    : null;

  return (
    <main className="w-full md:w-xl mx-auto px-4 py-8 space-y-6">
      <Suspense>
        {/* URLのクエリが変わったら値を変えたいのでkeyを持たせる */}
        <SearchInput key={query} />
      </Suspense>

      {!query && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-muted-foreground">
            検索例
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[
              "React",
              "Vue",
              "Node",
              "TypeScript",
              "Python",
              "Rust",
              "Tailwind CSS",
              "Laravel",
            ].map((example) => (
              <Link
                key={example}
                href={`?q=${encodeURIComponent(example)}`}
                className="px-3 py-2 rounded-lg bg-secondary hover:bg-secondary/80 text-sm transition-colors text-center"
              >
                {example}
              </Link>
            ))}
          </div>
        </div>
      )}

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
