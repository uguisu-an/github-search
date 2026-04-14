import type { Repository, SearchResult } from "@/lib/github";

export const mockRepo: Repository = {
  id: 1,
  full_name: "facebook/react",
  name: "react",
  owner: {
    login: "facebook",
    avatar_url: "https://avatars.githubusercontent.com/u/69631?v=4",
  },
  description: "The library for web and native user interfaces.",
  language: "JavaScript",
  stargazers_count: 220000,
  subscribers_count: 110000,
  forks_count: 45000,
  open_issues_count: 800,
  html_url: "https://github.com/facebook/react",
};

export const mockSearchResult: SearchResult = {
  total_count: 1,
  incomplete_results: false,
  items: [mockRepo],
};
