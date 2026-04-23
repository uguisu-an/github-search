import type { Repository } from "@/lib/github";

type Props = {
  repo: Repository;
};

const stats = (repo: Repository) => [
  { label: "Star数", value: repo.stargazers_count },
  { label: "Watcher数", value: repo.subscribers_count },
  { label: "Fork数", value: repo.forks_count },
  { label: "Issue数", value: repo.open_issues_count }, // open_issues_countにはPRも含まれる
];

export function StatsGrid({ repo }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
      {stats(repo).map(({ label, value }) => (
        <div key={label} className="space-y-1">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-semibold">{value.toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}
