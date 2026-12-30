import logoSvg from "@/assets/icons/mypolitics-primary-colour-on-light.svg?raw";
import { QuizShareImage } from "@/components/share/QuizShareImage/QuizShareImage";
import { SITE_URL } from "@/constants/document";
import type { QuizPageText } from "@/types/quiz-catalogue";
import { getQuizFunding } from "@/utils/survey/getQuizFunding";

import { getFundingSetData } from "./getFundingSetData";
import { renderShareImage } from "./renderShareImage";

// The link preview image of a quiz with a page, as a PNG: its name and
// description, as in the head of its page, and the signs of the programmes that
// paid for it, by the same rule as its page (`getQuizFunding`).
export const renderQuizShareImage = ({
  name,
  description,
  fundingTags,
}: Omit<QuizPageText, "slug">): Promise<Uint8Array> =>
  renderShareImage(
    <QuizShareImage
      name={name}
      description={description}
      logoSrc={`data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`}
      host={new URL(SITE_URL).host}
      fundingSets={getQuizFunding(fundingTags).map(({ shortSet }) =>
        getFundingSetData(shortSet),
      )}
    />,
  );
