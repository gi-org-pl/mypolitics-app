import { Button } from "@gi-org-pl/athena";
import { Plural, Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import playIcon from "@/assets/icons/play.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FORCED_COLORS_BORDER_CLASS_NAME } from "@/constants/forced-colors";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { focusElement } from "@/utils/dom/focusElement";
import { useIsPageTransitionAllowed } from "@/utils/page-transition/useIsPageTransitionAllowed";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { getProjectId } from "@/utils/survey/getProjectId";
import { handOverAnswer } from "@/utils/survey/hand-over/handOverAnswer";

import type { HomeFirstQuestionResultProps } from "./HomeFirstQuestionResult.types";

// The small result of the first answer, which grows in place of the answers:
// the map with the dot beside what happened and what is left, and the way on
// to the second question, which takes the focus. The way on opens the quiz's
// questionnaire and hands it the answer, so the quiz goes on at the second
// question. On a phone the button runs the whole width under the map and the
// text.
export const HomeFirstQuestionResult = ({
  slug,
  answerId,
  questionsLeft,
  map,
}: HomeFirstQuestionResultProps) => {
  const projectId = getProjectId(slug);
  const isTransitionAllowed = useIsPageTransitionAllowed();

  return (
    <div className="grid w-full grid-cols-[8rem_minmax(0,1fr)] items-center gap-4 motion-safe:transition-[opacity,scale] motion-safe:duration-250 motion-safe:ease-in-out motion-safe:starting:scale-95 motion-safe:starting:opacity-0 md:grid-cols-[7.5rem_minmax(0,1fr)] md:gap-x-6 md:gap-y-3">
      <div className="aspect-square w-full md:row-span-2">{map}</div>
      <div className="flex min-w-0 flex-col gap-1 md:self-end">
        <h3 className="font-(family-name:--font-family-poppins) text-lg leading-6 font-bold text-gi-primary">
          <Trans>Zapisaliśmy odpowiedź</Trans>
        </h3>
        <p className="text-sm leading-5 text-gi-dark-gray">
          <Plural
            value={questionsLeft}
            one="Zostało # pytanie do Twojej tożsamości."
            few="Zostały # pytania do Twojej tożsamości."
            many="Zostało # pytań do Twojej tożsamości."
            other="Zostało # pytania do Twojej tożsamości."
          />
        </p>
      </div>
      <Button
        asChild
        type="primary"
        variant="primary"
        className={`col-span-2 h-14 gap-3 px-6 text-base leading-none font-bold md:col-span-1 md:col-start-2 md:h-13 md:self-start md:justify-self-start ${FORCED_COLORS_BORDER_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <Link
          ref={focusElement}
          to={PATHS.survey(slug)}
          viewTransition={isTransitionAllowed}
          onClick={() => projectId && handOverAnswer(projectId, answerId)}
        >
          <Trans>Dalej - pytanie 2</Trans>
          <span
            aria-hidden="true"
            className={`${BUTTON_ICON_MASK_CLASS_NAME} h-4 w-3.5 mask-contain`}
            style={getIconMaskStyle(playIcon)}
          />
        </Link>
      </Button>
    </div>
  );
};
