import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { StatsGrid } from "@/components/stats-grid";
import { getRepository } from "@/lib/github";
import { Button } from "@/components/ui/button";

type Props = {
  params: { owner: string; name: string };
};

export default async function RepoPage({ params }: Props) {
  const { owner, name } = await params;
  const repo = await getRepository(owner, name);

  return (
    <main className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <Button variant="ghost" asChild>
        <Link href="/">← トップページへ戻る</Link>
      </Button>

      <div className="flex items-center gap-4">
        <Image
          src={repo.owner.avatar_url}
          alt={repo.owner.login}
          width={64}
          height={64}
          className="rounded-full"
        />
        <div>
          <h1 className="text-xl font-semibold">{repo.full_name}</h1>
          {repo.language && (
            <Badge variant="secondary" className="mt-1">
              {repo.language}
            </Badge>
          )}
        </div>
      </div>

      {repo.description && (
        <p className="text-muted-foreground">{repo.description}</p>
      )}

      <StatsGrid repo={repo} />

      <Button asChild>
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
          GitHubで見る
        </a>
      </Button>
    </main>
  );
}
