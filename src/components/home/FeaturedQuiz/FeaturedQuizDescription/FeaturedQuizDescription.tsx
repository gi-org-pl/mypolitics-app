import { useLingui } from "@lingui/react";

import type { FeaturedQuizDescriptionProps } from "./FeaturedQuizDescription.types";

// What the featured quiz is, in a sentence under its row, so that the page
// says it in its HTML as well; nothing when the quiz has no description.
export const FeaturedQuizDescription = ({
  description,
}: FeaturedQuizDescriptionProps) => {
  const { i18n } = useLingui();

  if (description === undefined) return null;

  return (
    <p className="text-base leading-6 text-gi-primary">{i18n._(description)}</p>
  );
};
