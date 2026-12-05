import { i18n } from "@lingui/core";

import logoSvg from "@/assets/icons/mypolitics-primary-colour-on-light.svg?raw";
import { QuizShareImage } from "@/components/share/QuizShareImage/QuizShareImage";
import { SITE_URL } from "@/constants/document";
import { QUIZ_HEADS } from "@/constants/page-heads";

import { renderShareImage } from "./renderShareImage";

// The link preview image of a quiz the app has a page for, as a PNG: its name
// and description from the head of its page, in the language of the app.
export const renderQuizShareImage = (slug: string): Promise<Uint8Array> => {
  const head = QUIZ_HEADS[slug];

  return renderShareImage(
    <QuizShareImage
      name={i18n._(head.title)}
      description={i18n._(head.description)}
      logoSrc={`data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`}
      host={new URL(SITE_URL).host}
    />,
  );
};
