import type { HostServices } from "@/types/host";
import { answerRequest } from "@/utils/host/answerRequest";
import { hasApiQuiz } from "@/utils/host/hasApiQuiz";

interface HostEnvironment {
  // The files of the build (`assets` in `wrangler.jsonc`).
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

// The host of the built site in production: a Cloudflare Worker in front of
// the files of the build. The rules are in `answerRequest`; this file only
// gives them the files and the API. It is not a part of the app.
export default {
  fetch: (request: Request, { ASSETS }: HostEnvironment) => {
    const readFile: HostServices["readFile"] = async (path, headers) => {
      const file = await ASSETS.fetch(
        new Request(`${new URL(request.url).origin}${path}`, {
          method: request.method,
          headers,
        }),
      );

      // The files answer an address spelled another way with a redirect of
      // their own, which would name a file and not a page.
      return file.status === 404 || file.headers.has("Location")
        ? undefined
        : file;
    };

    return answerRequest(request, { readFile, hasQuiz: hasApiQuiz });
  },
};
