const GITHUB_API = "https://api.github.com";

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

// --- 型定義 ---

export type Repository = {
  id: number;
  full_name: string;
  name: string;
  owner: {
    login: string;
    avatar_url: string;
  };
  description: string | null;
  language: string | null;
  stargazers_count: number;
  subscribers_count: number;
  forks_count: number;
  open_issues_count: number;
  html_url: string;
};

export type SearchResult = {
  total_count: number;
  incomplete_results: boolean;
  items: Repository[];
};

export type SearchParams = {
  q: string;
  sort?: "stars" | "forks" | "updated";
  order?: "asc" | "desc";
  per_page?: number;
  page?: number;
};

export type GithubApiError =
  | { type: "not_found"; resource: string }
  | { type: "unknown"; message: string };

export type GetRepositoryResult =
  | { success: true; data: Repository }
  | { success: false; error: GithubApiError };

// --- fetch関数 ---

export async function searchRepositories(
  params: SearchParams,
): Promise<SearchResult> {
  const { q, sort = "stars", order = "desc", per_page = 10, page = 1 } = params;

  const url = new URL(`${GITHUB_API}/search/repositories`);
  url.searchParams.set("q", q);
  url.searchParams.set("sort", sort);
  url.searchParams.set("order", order);
  url.searchParams.set("per_page", String(per_page));
  url.searchParams.set("page", String(page));

  const res = await fetch(url.toString(), {
    headers,
    next: { revalidate: 60 }, // 60秒キャッシュ
  });

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status}`);
  }

  return res.json();
}

export async function getRepository(
  owner: string,
  name: string,
): Promise<GetRepositoryResult> {
  const res = await fetch(`${GITHUB_API}/repos/${owner}/${name}`, {
    headers,
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    if (res.status === 404) {
      return {
        success: false,
        error: { type: "not_found", resource: "Repository" },
      };
    }
    return {
      success: false,
      error: { type: "unknown", message: `GitHub API error: ${res.status}` },
    };
  }

  return {
    success: true,
    data: await res.json(),
  };
}
