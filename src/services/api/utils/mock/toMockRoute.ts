import type { InternalAxiosRequestConfig } from "axios";

import type { MockRoute } from "@/types/quiz-mock";

const GET_ROUTES: readonly [
  RegExp,
  Exclude<MockRoute["kind"], "create-result">,
][] = [
  [/^\/v1\/project\/([^/]+)$/, "project"],
  [/^\/v1\/survey\/([^/]+)$/, "survey"],
  [/^\/v1\/survey\/([^/]+)\/result-sections$/, "sections"],
  [/^\/v1\/result\/([^/]+)$/, "result"],
];

// Which request of the API the mock may answer, by its method and its path
// (the identifier decoded and in lower case, as the API compares them), or
// nothing for any other request.
export const toMockRoute = ({
  method,
  url,
}: Pick<InternalAxiosRequestConfig, "method" | "url">):
  | MockRoute
  | undefined => {
  const path = url?.split("?")[0] ?? "";
  const verb = method?.toLowerCase() ?? "get";

  if (verb === "post") {
    return path === "/v1/result" ? { kind: "create-result" } : undefined;
  }

  if (verb !== "get") return undefined;

  for (const [pattern, kind] of GET_ROUTES) {
    const match = pattern.exec(path);

    if (match) {
      try {
        return { kind, id: decodeURIComponent(match[1]).toLowerCase() };
      } catch {
        return undefined;
      }
    }
  }

  return undefined;
};
