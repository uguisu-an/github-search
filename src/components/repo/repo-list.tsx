import { RepoCard } from "@/components/repo/repo-card";
import { PaginationControls } from "@/components/repo/pagination-controls";
import type { Repository } from "@/lib/github";

const PER_PAGE = 10;

type Props = {
  repos: Repository[];
  totalCount: number;
  currentPage: number;
};

export function RepoList({ repos, totalCount, currentPage }: Props) {
  const totalPages = Math.min(Math.ceil(totalCount / PER_PAGE), 100); // GitHub APIは最大1000件

  return (
    <div className="space-y-3">
      {repos.map((repo) => (
        <RepoCard key={repo.id} repo={repo} />
      ))}
      <PaginationControls currentPage={currentPage} totalPages={totalPages} />
    </div>
  );
}
