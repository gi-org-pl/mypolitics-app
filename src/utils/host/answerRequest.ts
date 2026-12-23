import {
  PRODUCTION_HOSTNAMES,
  PRODUCTION_ORIGIN,
  QUIZ_ADDRESS,
  REDIRECT_CACHE_CONTROL,
  RESULT_ADDRESS,
  SHELL_ADDRESSES,
} from "@/constants/host";
import { SPA_FALLBACK_FILE } from "@/constants/seo";
import type { HostServices } from "@/types/host";
import { isQuizAddress } from "@/utils/quiz-slugs/isQuizAddress";

import { getHostRedirect } from "./getHostRedirect";
import { toHostResponse } from "./toHostResponse";

const toPageFile = (path: string) =>
  path === "/" ? "/index.html" : `${path}/index.html`;

// What the host of the built site answers a visit with, the first that fits:
// 1. a file of the build, by its exact address; the HTML files themselves are
//    not addresses of the site;
// 2. a prerendered page, with 200. Its address has no trailing slash and is in
//    lower case; the other spellings lead to it with 301;
// 3. a legacy address: a redirect to what replaced it (`getHostRedirect`);
// 4. a page only the app can draw: the empty shell of the app with 200
//    (`SHELL_ADDRESSES`, a result, a quiz the API has);
// 5. anything else: the shell with 404, in which the app shows its not-found
//    page.
// `http` and `www` lead to the same address of the one origin, in the same hop
// as a redirect of the path. While the API cannot say whether a quiz exists,
// its page is served as if it did.
export const answerRequest = async (
  request: Request,
  { readFile, hasQuiz }: HostServices,
): Promise<Response> => {
  const url = new URL(request.url);
  const { pathname, search } = url;
  const isProduction = PRODUCTION_HOSTNAMES.includes(url.hostname);
  const origin = isProduction ? PRODUCTION_ORIGIN : url.origin;
  const path = pathname.replace(/\/+$/, "") || "/";

  const answer = (
    response: Response,
    { status, noIndex = false }: { status?: number; noIndex?: boolean } = {},
  ) => toHostResponse(response, { status, noIndex: noIndex || !isProduction });

  const redirect = (target: string, status = 301) =>
    answer(
      new Response(null, {
        status,
        headers: {
          "Cache-Control": REDIRECT_CACHE_CONTROL,
          Location: target.startsWith("/") ? `${origin}${target}` : target,
        },
      }),
    );

  const shell = async (status: number, noIndex: boolean) => {
    const file = await readFile(`/${SPA_FALLBACK_FILE}`);

    return file === undefined
      ? answer(new Response("The site is incomplete", { status: 500 }))
      : answer(file, { status, noIndex });
  };

  // Serves an address, or leads to it when the visit spelled it another way.
  const serve = (address: string, page: () => Response | Promise<Response>) =>
    url.origin === origin && pathname === address
      ? page()
      : redirect(`${address}${search}`);

  if (request.method !== "GET" && request.method !== "HEAD") {
    return answer(
      new Response("Method not allowed", {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      }),
    );
  }

  if (/\.[^/]*$/.test(pathname)) {
    const file = pathname.endsWith(".html")
      ? undefined
      : await readFile(pathname, request.headers);

    if (file !== undefined) return serve(pathname, () => answer(file));
    // A script of an earlier deployment: a page in its place would be read as
    // one.
    if (pathname.startsWith("/assets/")) {
      return answer(new Response("Not found", { status: 404 }));
    }
  } else {
    for (const address of new Set([path, path.toLowerCase()])) {
      const page = await readFile(toPageFile(address), request.headers);

      if (page !== undefined) return serve(address, () => answer(page));
    }
  }

  const replacement = getHostRedirect(pathname, search);

  if (replacement !== undefined) {
    return redirect(replacement.target, replacement.status);
  }

  if (RESULT_ADDRESS.test(path)) return serve(path, () => shell(200, false));

  if (SHELL_ADDRESSES.some((pattern) => pattern.test(path))) {
    return serve(path, () => shell(200, true));
  }

  const quiz = QUIZ_ADDRESS.exec(path)?.[1];

  if (quiz !== undefined && isQuizAddress(quiz)) {
    return serve(path, async () => {
      const isFound = (await hasQuiz(quiz.toLowerCase())) !== false;

      return shell(isFound ? 200 : 404, !isFound);
    });
  }

  return serve(pathname, () => shell(404, true));
};
