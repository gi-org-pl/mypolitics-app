import type { LoaderFunctionArgs } from "react-router";

import { SHARE_IMAGE_TYPE } from "@/constants/share";
import { listedQuizPageLoader } from "@/services/api/listedQuizPageLoader";
import { getAppQuizPage } from "@/utils/document/getAppQuizPage";
import { renderQuizShareImage } from "@/utils/share/renderQuizShareImage";

// The link preview image of a quiz, at /quizzes/:quizSlug/share.png. It is
// drawn when the app is built (the address of every quiz with a page is in the
// prerender list) and served as a file; no browser ever runs this. A quiz
// without a page of the build, or a slug in another letter case, has no image.
export const loader = async ({ params }: LoaderFunctionArgs) => {
  const quiz =
    getAppQuizPage(params.quizSlug) ??
    (await listedQuizPageLoader(params.quizSlug));

  if (!quiz || quiz.slug !== params.quizSlug) {
    throw new Response(null, { status: 404 });
  }

  // A copy on its own ArrayBuffer, which a Response body accepts.
  return new Response(new Uint8Array(await renderQuizShareImage(quiz)), {
    headers: { "Content-Type": SHARE_IMAGE_TYPE },
  });
};
