import type { LoaderFunctionArgs } from "react-router";

import { QUIZ_PROJECT_IDS as QUIZ_PAGE_PROJECT_IDS } from "@/constants/quiz";
import { SHARE_IMAGE_TYPE } from "@/constants/share";
import { renderQuizShareImage } from "@/utils/share/renderQuizShareImage";
import { findQuizSlug } from "@/utils/survey/findQuizSlug";

// The link preview image of a quiz, at /quizzes/:quizSlug/share.png. It is
// drawn when the app is built (the address of every quiz is in the prerender
// list) and served as a file; no browser ever runs this. A quiz the app does
// not know, or a slug in another letter case, has no image.
export const loader = async ({ params }: LoaderFunctionArgs) => {
  const slug = findQuizSlug(params.quizSlug, QUIZ_PAGE_PROJECT_IDS);

  if (slug === undefined || slug !== params.quizSlug) {
    throw new Response(null, { status: 404 });
  }

  // A copy on its own ArrayBuffer, which a Response body accepts.
  return new Response(new Uint8Array(await renderQuizShareImage(slug)), {
    headers: { "Content-Type": SHARE_IMAGE_TYPE },
  });
};
