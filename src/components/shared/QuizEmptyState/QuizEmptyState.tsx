import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import searchIcon from "@/assets/icons/search.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { QuizEmptyStateProps } from "./QuizEmptyState.types";

// A quiz list that its search and filters left empty: a light card that
// says so, quoting the search, and one way back to every quiz.
export const QuizEmptyState = ({ query, onClear }: QuizEmptyStateProps) => {
  const search = query.trim();

  return (
    <div className="flex w-full flex-col items-center gap-3 rounded-3xl bg-gi-ash px-5 py-8 text-center md:px-8 md:py-10">
      <span
        aria-hidden="true"
        className="flex size-12 items-center justify-center rounded-full bg-white"
      >
        <span
          className={`${ICON_MASK_CLASS_NAME} size-5 mask-contain text-gi-primary forced-colors:bg-[color:CanvasText]`}
          style={getIconMaskStyle(searchIcon)}
        />
      </span>
      <h3 className="font-(family-name:--font-family-poppins) text-lg leading-6 font-bold break-words text-gi-primary md:text-xl md:leading-7">
        {search ? (
          <Trans>Nie znaleźliśmy quizu „{search}”</Trans>
        ) : (
          <Trans>Nie znaleźliśmy takiego quizu</Trans>
        )}
      </h3>
      <p className="text-sm leading-5 text-gi-dark-gray md:text-base md:leading-5.5">
        <Trans>Sprawdź pisownię albo poluzuj filtry.</Trans>
      </p>
      <Button
        type="outlined"
        variant="primary"
        onClick={onClear}
        className={`mt-1 h-10 px-4 text-sm font-bold ${FOCUS_CLASS_NAME}`}
      >
        <Trans>Wyczyść wyszukiwanie i filtry</Trans>
      </Button>
    </div>
  );
};
