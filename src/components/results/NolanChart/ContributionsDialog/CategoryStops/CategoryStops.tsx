import { useLingui } from "@lingui/react/macro";

import type { ResolvedCategoryArrow } from "@/types/results";

import { useArrowMoves } from "../utils/useArrowMoves";

interface CategoryStopsProps {
  arrows: ResolvedCategoryArrow[];
}

// One line per category that moved the position: its number and colour as
// on the map, its name, and a sentence of which questions moved the taker
// which way and how much. Then the categories that hardly moved it, and the
// ones with no compass question, each group in one line.
export const CategoryStops = ({ arrows }: CategoryStopsProps) => {
  const { t } = useLingui();

  const toMoves = useArrowMoves();

  const toSentence = (arrow: ResolvedCategoryArrow): string => {
    const first = arrow.firstQuestionNumber;
    const last = arrow.lastQuestionNumber;
    const moves = toMoves(arrow);

    return first === last
      ? t`Pytanie ${first} przesunęło Cię ${moves}.`
      : t`Pytania ${first}-${last} przesunęły Cię ${moves}.`;
  };

  const shown = arrows.filter(({ kind }) => kind === "arrow");
  const minor = arrows
    .filter(({ kind }) => kind === "minor")
    .map(({ categoryName }) => categoryName)
    .join(", ");
  const none = arrows
    .filter(({ kind }) => kind === "none")
    .map(({ categoryName }) => categoryName)
    .join(", ");

  return (
    <div className="flex flex-col gap-2.5 text-sm leading-5">
      {shown.map((arrow) => (
        <div
          key={arrow.categoryId}
          data-testid="contributions-stop"
          className="flex items-start gap-2.5"
        >
          <span
            aria-hidden="true"
            className="flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] leading-none font-bold text-white"
            style={{ backgroundColor: arrow.color }}
          >
            {arrow.number}
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <p className="font-bold text-gi-primary">{arrow.categoryName}</p>
            <p className="text-gi-dark-gray">{toSentence(arrow)}</p>
          </div>
        </div>
      ))}
      {minor && (
        <p className="pl-7.5 text-gi-dark-gray">
          {t`${minor}: prawie bez wpływu.`}
        </p>
      )}
      {none && (
        <p className="pl-7.5 text-gi-dark-gray">
          {t`${none}: nie wpływa na kompas.`}
        </p>
      )}
    </div>
  );
};
