import { useLingui } from "@lingui/react";
import { useEffect, useState } from "react";

import { getHeroQuizSlug } from "@/services/api/client/getHeroQuizSlug";
import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";
import { pickHomeQuizzes } from "@/utils/quiz-catalogue/pickHomeQuizzes";

// The hero of the list the visit knows, or of the one the build had.
const getKnownHeroSlug = async (
  language: string,
): Promise<string | undefined> => {
  const quizzes = await quizCatalogueStore.restore(language);

  return quizzes && pickHomeQuizzes(quizzes).hero?.slug;
};

// The slug of the quiz in the hero of the home page, asked of the API each
// time, because the tag moves without a new build. When the API does not
// answer it is the last one known. `isRead` is false until then; read without
// a slug, the hero has no quiz. Nothing is asked while the slug is not needed.
export const useHeroQuizSlug = ({
  isNeeded,
}: {
  isNeeded: boolean;
}): { isRead: boolean; slug?: string } => {
  const { i18n } = useLingui();
  const language = i18n.locale;
  const [hero, setHero] = useState<{ isRead: boolean; slug?: string }>({
    isRead: false,
  });

  useEffect(() => {
    if (!isNeeded) return;

    let isLeft = false;

    getHeroQuizSlug(language)
      .catch(() => getKnownHeroSlug(language))
      .catch(() => undefined)
      .then((slug) => {
        if (!isLeft) setHero({ isRead: true, slug });
      });

    return () => {
      isLeft = true;
    };
  }, [isNeeded, language]);

  return hero;
};
