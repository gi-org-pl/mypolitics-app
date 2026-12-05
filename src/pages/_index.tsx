import type { MetaArgs } from "react-router";

import { FeaturedQuiz } from "@/components/home/FeaturedQuiz/FeaturedQuiz";
import { FeaturesList } from "@/components/home/FeaturesList/FeaturesList";
import { PartnersList } from "@/components/home/PartnersList/PartnersList";
import { QuizSection } from "@/components/home/QuizSection/QuizSection";
import { PromotionBanner } from "@/components/shared/PromotionBanner/PromotionBanner";
import {
  FEATURED_QUIZ,
  HOME_PARTNER_SECTIONS,
  HOME_QUIZZES,
} from "@/constants/home";
import { HOME_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { useRequireAuth } from "@/utils/auth/useRequireAuth";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { doNothing } from "@/utils/function/doNothing";
import { useHomeContent } from "@/utils/home/useHomeContent";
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

// The spacing around and between the sections belongs to the page: the shell
// adds none. Every quiz card is a link to the address of its quiz, which
// opens inside the app without a full page load; a quiz the app has no
// survey for yet ends on the not-found page (`HomeQuizCard`).
// Creating a quiz needs an account, so it asks for one first; behind it there
// is nothing yet - the editor starts there once it exists. Showing more
// quizzes has nothing behind it yet either.
export default function HomePage() {
  const { promotions, features } = useHomeContent();
  const requireAuth = useRequireAuth();

  return (
    <div className="mx-auto box-content flex max-w-300 flex-col gap-4 px-4 pt-4 pb-8 md:gap-8 md:pt-8 md:pb-24">
      <PromotionBanner promotions={promotions} />

      <FeaturedQuiz quiz={FEATURED_QUIZ} />

      <FeaturesList features={features} />

      <PartnersList sections={HOME_PARTNER_SECTIONS} />

      <QuizSection
        quizzes={HOME_QUIZZES}
        onShowMore={doNothing}
        onCreate={() => requireAuth("create-quiz", doNothing)}
      />
    </div>
  );
}
