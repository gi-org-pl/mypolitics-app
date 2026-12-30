import { useLingui } from "@lingui/react";
import { useMemo } from "react";
import type { MetaArgs } from "react-router";

import { HomeContact } from "@/components/home/HomeContact/HomeContact";
import { HomeEditorPromo } from "@/components/home/HomeEditorPromo/HomeEditorPromo";
import { HomeFeatured } from "@/components/home/HomeFeatured/HomeFeatured";
import { HomeHero } from "@/components/home/HomeHero/HomeHero";
import { HomeHeroPlaceholder } from "@/components/home/HomeHeroPlaceholder/HomeHeroPlaceholder";
import { HomePress } from "@/components/home/HomePress/HomePress";
import { HomeQuizzes } from "@/components/home/HomeQuizzes/HomeQuizzes";
import { PartnersList } from "@/components/home/PartnersList/PartnersList";
import { QuizClosingBand } from "@/components/quiz/QuizClosingBand/QuizClosingBand";
import { QuizFinder } from "@/components/shared/QuizFinder/QuizFinder";
import {
  HOME_CLOSING_SLUG,
  HOME_HERO_COLORS,
  HOME_PARTNER_SECTIONS,
  HOME_PRESS,
} from "@/constants/home";
import { HOME_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { quizCatalogueClientLoader } from "@/services/api/quizCatalogueClientLoader";
import { quizCatalogueLoader } from "@/services/api/quizCatalogueLoader";
import type { QuizListPageProps } from "@/types/quiz-catalogue";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { pickHomeQuizzes } from "@/utils/quiz-catalogue/pickHomeQuizzes";
import { useQuizCatalogue } from "@/utils/quiz-list/useQuizCatalogue";
import { toOrganizationJsonLd } from "@/utils/structured-data/toOrganizationJsonLd";
import { toWebSiteJsonLd } from "@/utils/structured-data/toWebSiteJsonLd";

// Its own title, which names the site, a description and the canonical
// address of the home page, and the structured data of the organisation and
// of the site.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    {
      head: HOME_HEAD,
      path: PATHS.home,
      isTitleStandalone: true,
      structuredData: [toOrganizationJsonLd(), toWebSiteJsonLd()],
    },
    matches,
  );

// The list is read when the site is built and again in the browser
// (`useQuizCatalogue`), never because the address changed: the search and the
// filters live in it.
export const loader = quizCatalogueLoader;
export const clientLoader = quizCatalogueClientLoader;
export const shouldRevalidate = () => false;

// The spacing around and between the sections belongs to the page: the shell
// adds none. Every quiz card is a link to the address of its quiz, which
// opens inside the app without a full page load.
// The quiz finder comes before the list of quizzes: it is the shorter way to
// a quiz (the owner's decision, #920). Creating a quiz has a section of its
// own after the list, which leads to the editor's landing page.
// The closing band is as wide as the window and touches the footer, as on the
// page of a quiz. With no quiz in the hero the page opens with the next
// section it has, and its heading is there for assistive technology alone.
export default function HomePage({ loaderData }: QuizListPageProps) {
  const { i18n } = useLingui();
  const { status, quizzes, retry } = useQuizCatalogue(loaderData);
  const home = useMemo(() => pickHomeQuizzes(quizzes), [quizzes]);
  const isLoading = status === "loading";

  return (
    <>
      <div className="mx-auto box-content flex max-w-300 flex-col gap-4 px-4 pt-4 pb-12 md:gap-8 md:pt-8 md:pb-24">
        {home.hero ? (
          <HomeHero quiz={home.hero} />
        ) : (
          <>
            <h1 className="sr-only">{i18n._(HOME_HEAD.title)}</h1>
            {status === "loading" && <HomeHeroPlaceholder />}
          </>
        )}

        <HomeFeatured quizzes={home.highlighted} isLoading={isLoading} />

        <QuizFinder catalogue={home.listing} isLoading={isLoading} />

        <HomeQuizzes
          quizzes={home.others}
          catalogue={home.listing}
          status={status}
          onRetry={retry}
        />

        <HomeEditorPromo to={PATHS.editorLanding} />

        <HomePress entries={HOME_PRESS} />

        <PartnersList sections={HOME_PARTNER_SECTIONS} />

        <HomeContact />
      </div>

      <QuizClosingBand slug={HOME_CLOSING_SLUG} colors={HOME_HERO_COLORS} />
    </>
  );
}
