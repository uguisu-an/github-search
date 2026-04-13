import { http, HttpResponse } from "msw";
import { mockRepo, mockSearchResult } from "./github";

export const handlers = [
  http.get("https://api.github.com/search/repositories", () => {
    return HttpResponse.json(mockSearchResult);
  }),

  http.get("https://api.github.com/repos/:owner/:name", () => {
    return HttpResponse.json(mockRepo);
  }),
];
