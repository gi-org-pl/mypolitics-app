import { getLlmsTxt } from "@/utils/seo/getLlmsTxt";

// `/llms.txt` (#411): what the site is, for language models and AI search.
// Written when the app is built (it is in the prerender list) and served as a
// file; a build kept out of search engines does not publish it.
export const loader = () =>
  new Response(getLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
