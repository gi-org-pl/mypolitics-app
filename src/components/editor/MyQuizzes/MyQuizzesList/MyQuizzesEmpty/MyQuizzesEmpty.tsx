import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import { StartButtonCreateIcon } from "@/components/shared/StartButton/StartButtonCreateIcon/StartButtonCreateIcon";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { PATHS } from "@/constants/paths";
import { START_BUTTON_GROUP_CLASS_NAME } from "@/constants/start-button";
import { useIsMotionReduced } from "@/utils/motion/useIsMotionReduced";

import type { MyQuizzesEmptyProps } from "./MyQuizzesEmpty.types";

// An author with no quiz yet: one dashed card in the place of the first
// quiz, the way to a new one, with the mark every such way has. No words
// besides.
export const MyQuizzesEmpty = ({ layout }: MyQuizzesEmptyProps) => {
  const isStill = useIsMotionReduced();

  return (
    <Link
      to={PATHS.editorNew}
      className={`${START_BUTTON_GROUP_CLASS_NAME} flex w-full items-center justify-center gap-3 border-2 border-dashed border-gi-primary/30 text-gi-primary hover:bg-gi-ash/60 ${layout === "card" ? "h-45 flex-col rounded-3xl" : "h-30 rounded-[20px]"} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-gi-ash">
        <StartButtonCreateIcon tone="white" isStill={isStill} />
      </span>
      <span className="font-(family-name:--font-family-poppins) text-lg leading-6 font-bold">
        <Trans>Nowy quiz</Trans>
      </span>
    </Link>
  );
};
