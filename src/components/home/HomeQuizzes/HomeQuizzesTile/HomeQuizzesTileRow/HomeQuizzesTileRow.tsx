import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { STACK_LENGTH } from "../HomeQuizzesTile.constants";
import { HomeQuizzesTileArrow } from "../HomeQuizzesTileArrow/HomeQuizzesTileArrow";
import type { HomeQuizzesTileRowProps } from "./HomeQuizzesTileRow.types";
import { HomeQuizzesTileStack } from "./HomeQuizzesTileStack/HomeQuizzesTileStack";

// The tile of all quizzes as the last row of the phone list, built like a
// quiz's row: a stack of pictures of other quizzes, "Wszystkie quizy" with
// the count under it, and the round arrow.
export const HomeQuizzesTileRow = ({
  href,
  countLabel,
  pictures,
}: HomeQuizzesTileRowProps) => (
  <Link
    to={href}
    className={`flex w-full items-center gap-3 rounded-[20px] bg-gi-ash py-2 pr-3 pl-2 transition-colors duration-200 hover:bg-gi-ash-hover ${FOCUS_CLASS_NAME}`}
  >
    {pictures.length > 0 && (
      <HomeQuizzesTileStack pictures={pictures.slice(0, STACK_LENGTH)} />
    )}
    <span className="flex min-w-0 flex-1 flex-col gap-1">
      <span className="font-(family-name:--font-family-poppins) text-base leading-5.5 font-bold wrap-break-word text-gi-primary">
        <Trans>Wszystkie quizy</Trans>
      </span>{" "}
      <span className="text-sm leading-5 font-medium text-gi-dark-gray">
        {countLabel}
      </span>
    </span>
    <HomeQuizzesTileArrow size="row" />
  </Link>
);
