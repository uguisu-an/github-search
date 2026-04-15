import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Repository } from "@/lib/github";

type Props = {
  repo: Repository;
};

export function RepoCard({ repo }: Props) {
  return (
    <Link href={`/repo/${repo.owner.login}/${repo.name}`} className="block">
      <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
        <CardContent className="flex items-center gap-4">
          <Image
            src={repo.owner.avatar_url}
            alt={repo.owner.login}
            width={40}
            height={40}
            className="rounded-full"
          />
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate">{repo.full_name}</p>
            {repo.language && (
              <Badge variant="secondary" className="mt-1">
                {repo.language}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
