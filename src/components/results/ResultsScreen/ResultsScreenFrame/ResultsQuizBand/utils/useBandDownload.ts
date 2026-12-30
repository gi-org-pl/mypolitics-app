import { useCallback } from "react";

import type { ShortResultsCardProps } from "@/components/results/ShortResultsCard/ShortResultsCard.types";
import { useCardDownload } from "@/utils/short-results/useCardDownload";

// Downloads the card of a result it is not on screen with. The card and the
// code that draws it are fetched with the first press, so the page of a
// result is not made heavier by them.
export const useBandDownload = (
  { results, quizName, background, tags }: Partial<ShortResultsCardProps>,
  fileName: string,
) => {
  const drawCard = useCallback(async () => {
    if (!results || !background) throw new Error("There is nothing to draw");

    const { drawShortResultsCard } = await import(
      "@/components/results/ShortResultsCard/utils/drawShortResultsCard"
    );

    return drawShortResultsCard({
      results,
      quizName: quizName ?? "",
      background,
      tags,
    });
  }, [results, quizName, background, tags]);

  return useCardDownload(drawCard, fileName);
};
