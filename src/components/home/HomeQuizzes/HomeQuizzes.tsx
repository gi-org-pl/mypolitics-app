import { Button } from "@gi-org-pl/athena";
import { plural } from "@lingui/core/macro";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import pencilRulerIcon from "@/assets/icons/pencil-ruler.svg";
import { MotionPauseButton } from "@/components/shared/MotionPauseButton/MotionPauseButton";
import { QuizEmptyState } from "@/components/shared/QuizEmptyState/QuizEmptyState";
import { QuizGrid } from "@/components/shared/QuizGrid/QuizGrid";
import { QuizToolbar } from "@/components/shared/QuizToolbar/QuizToolbar";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FORCED_COLORS_BORDER_CLASS_NAME } from "@/constants/forced-colors";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getTabPanelIdentity } from "@/utils/dom/getTabPanelIdentity";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { HomeQuizzesProps } from "./HomeQuizzes.types";
import { HomeQuizzesTile } from "./HomeQuizzesTile/HomeQuizzesTile";
import { useHomeQuizzes } from "./utils/useHomeQuizzes";

// The "Quizy" section of the home page: the heading with the button that
// stops the cards' movement, the toolbar shared with /quizzes,
// then the grid of five quizzes closed by the tile of all quizzes, or the
// empty state when the search and filters leave nothing. The list is the
// panel of the chosen category tab, and how many quizzes match is announced
// as it changes. "Stwórz własny" stays under the grid until the editor's
// section of the page takes it over.
export const HomeQuizzes = ({
  quizzes,
  catalogue,
  onCreate,
}: HomeQuizzesProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const home = useHomeQuizzes(quizzes, catalogue);
  const panel = getTabPanelIdentity(home.filters.category);

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-4 md:gap-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id={headingId}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
        >
          {t`Quizy`}
        </h2>
        <MotionPauseButton />
      </div>
      <div className="flex w-full flex-col gap-3 md:gap-4">
        <QuizToolbar
          filters={home.filters}
          counts={home.counts}
          resultCount={home.count}
          onChange={home.changeFilters}
        />
        <p role="status" className="sr-only">
          {t({
            message: plural(home.count, {
              one: "Pasuje # quiz",
              few: "Pasują # quizy",
              many: "Pasuje # quizów",
              other: "Pasuje # quizu",
            }),
          })}
        </p>
        <div role="tabpanel" id={panel.id} aria-labelledby={panel.labelledBy}>
          {home.shown.length > 0 ? (
            <QuizGrid quizzes={home.shown}>
              <HomeQuizzesTile
                href={home.href}
                count={home.count}
                quizzes={home.pictures}
              />
            </QuizGrid>
          ) : (
            <QuizEmptyState
              query={home.filters.query}
              onClear={home.clearFilters}
            />
          )}
        </div>
      </div>
      <Button
        type="primary"
        variant="primary"
        className={`h-12 gap-3 self-start px-3.75 text-base leading-none font-bold ${FORCED_COLORS_BORDER_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
        LeftIcon={
          <span
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
            style={getIconMaskStyle(pencilRulerIcon)}
          />
        }
        onClick={onCreate}
      >
        <Trans>Stwórz własny</Trans>
      </Button>
    </section>
  );
};
