import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";
import { Link } from "react-router";

import plusIcon from "@/assets/icons/plus.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FORCED_COLORS_BORDER_CLASS_NAME } from "@/constants/forced-colors";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { ComparisonJoinProps } from "./ComparisonJoin.types";

// The card under the summary of a comparison opened from a link by someone
// who is not in it: one way in. With a result of the quiz this browser
// knows, that result joins the comparison, and the viewer is "you" in a copy
// of their own; without one, the quiz, which brings them back to the
// comparison once it is finished.
export const ComparisonJoin = ({ ownPath, quizPath }: ComparisonJoinProps) => {
  const { t } = useLingui();
  const titleId = useId();
  const path = ownPath ?? quizPath;

  if (!path) return null;

  return (
    <section
      aria-labelledby={titleId}
      className="flex w-full min-w-0 flex-wrap items-center justify-between gap-3 rounded-2xl border border-gi-dark-ash p-4"
    >
      <h3
        id={titleId}
        className="min-w-0 text-base leading-5 font-bold wrap-break-word text-gi-primary"
      >
        {t`Dołącz do porównania`}
      </h3>
      <Button
        asChild
        type="primary"
        variant="primary"
        size="small"
        className={`h-8 max-w-full shrink-0 gap-2 rounded-full px-4 text-base font-bold ${FORCED_COLORS_BORDER_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <Link to={path}>
          <span
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
            style={getIconMaskStyle(plusIcon)}
          />
          {ownPath ? t`Dodaj swój wynik` : t`Rozwiąż quiz i dołącz`}
        </Link>
      </Button>
    </section>
  );
};
