import { i18n } from "@lingui/core";
import { t } from "@lingui/core/macro";
import type { MetaDescriptor } from "react-router";

import { SITE_URL } from "@/constants/document";
import { PATHS } from "@/constants/paths";
import {
  SHARE_IMAGE_HEIGHT,
  SHARE_IMAGE_TYPE,
  SHARE_IMAGE_WIDTH,
} from "@/constants/share";
import type { MetaMatch } from "@/types/document";
import type { QuizPageText } from "@/types/quiz-catalogue";
import { findHomeQuiz } from "@/utils/home/findHomeQuiz";
import { toOrganizationJsonLd } from "@/utils/structured-data/toOrganizationJsonLd";
import { toQuizJsonLd } from "@/utils/structured-data/toQuizJsonLd";
import { toWebPageJsonLd } from "@/utils/structured-data/toWebPageJsonLd";
import { stripMessageTags } from "@/utils/text/stripMessageTags";

import { getAppQuizPage } from "./getAppQuizPage";
import { toMetaKey } from "./toMetaKey";
import { toPageMeta } from "./toPageMeta";
import { withParentMeta } from "./withParentMeta";

// The head tags of the page of a quiz: its name and description, and its
// address with the slug as the app writes it, whatever the letter case of the
// address it was opened at, its own share image (drawn when the app is
// built, `quizzes.$quizSlug_.share[.png].ts`), and structured data that says
// the page is about a quiz. That is for a quiz the app has a head for and for
// one the build read from the API's list (`listed`). A quiz of the home page
// that is neither (#538: its landing page is read from the temporary quiz data
// or the home page) is named and described as the home page does, with the
// site's share image. Any other address may be a quiz of the community, which
// only the browser reads (#837): until it does, the page has the head of the
// site without its robots tag, and the page adds its title, canonical
// address and robots tag once it knows the quiz, or the robots tag of the
// not-found page when there is none.
export const getQuizPageMeta = (
  slug: string | undefined,
  matches: ReadonlyArray<MetaMatch | undefined>,
  listed?: QuizPageText | null,
): MetaDescriptor[] => {
  const page = getAppQuizPage(slug) ?? listed;

  if (page) {
    const { name, description } = page;
    const path = PATHS.quiz(page.slug);
    const imageUrl = `${SITE_URL}${PATHS.quizShareImage(page.slug)}`;

    return withParentMeta(
      matches,
      toPageMeta({
        title: name,
        description,
        path,
        image: {
          url: imageUrl,
          type: SHARE_IMAGE_TYPE,
          width: SHARE_IMAGE_WIDTH,
          height: SHARE_IMAGE_HEIGHT,
          alt: t`${name} - quiz myPolitics`,
        },
        structuredData: [
          toOrganizationJsonLd(),
          toWebPageJsonLd(
            { name, description, path },
            toQuizJsonLd({ name, description, imageUrl }),
          ),
        ],
      }),
    );
  }

  const homeQuiz = findHomeQuiz(slug);

  if (homeQuiz?.description !== undefined) {
    const name = i18n._(homeQuiz.name);
    const description = stripMessageTags(i18n._(homeQuiz.description));
    const path = PATHS.quiz(homeQuiz.id);

    return withParentMeta(
      matches,
      toPageMeta({
        title: name,
        description,
        path,
        structuredData: [
          toOrganizationJsonLd(),
          toWebPageJsonLd(
            { name, description, path },
            toQuizJsonLd({ name, description }),
          ),
        ],
      }),
    );
  }

  return withParentMeta(matches, []).filter(
    (descriptor) => toMetaKey(descriptor) !== "name:robots",
  );
};
