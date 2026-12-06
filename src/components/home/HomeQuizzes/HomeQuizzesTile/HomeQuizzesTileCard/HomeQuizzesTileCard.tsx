import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import gridIcon from "@/assets/icons/grid.svg";
import { QuizFactChip } from "@/components/shared/QuizFactChip/QuizFactChip";
import { FOCUS_CLASS_NAME } from "@/constants/focus";

import { HomeQuizzesTileArrow } from "../HomeQuizzesTileArrow/HomeQuizzesTileArrow";
import type { HomeQuizzesTileCardProps } from "./HomeQuizzesTileCard.types";
import { HomeQuizzesTilePeek } from "./HomeQuizzesTilePeek/HomeQuizzesTilePeek";

// The tile of all quizzes in the grid, built like a quiz's tile so that it
// lines up with its neighbours: the same body (24 px of padding, 12 below,
// a 48 px head, 16 px gap), the count chip pinned to the bottom of the text
// on the chip line of the row, and the pictures of the other quizzes
// peeking from the bottom edge where a tile has its orientations - on a
// light surface instead of a picture.
export const HomeQuizzesTileCard = ({
  href,
  countLabel,
  pictures,
}: HomeQuizzesTileCardProps) => (
  <Link
    to={href}
    className={`group relative isolate flex size-full flex-col overflow-hidden rounded-3xl border border-gi-light-gray-dark bg-gi-ash text-gi-primary transition-shadow duration-200 hover:shadow-[0_12px_24px_-8px_rgb(0_30_36/0.25)] ${FOCUS_CLASS_NAME}`}
  >
    <span
      className={`flex flex-1 flex-col gap-3.5 px-5 pt-5 md:gap-4 md:px-6 md:pt-6 ${
        pictures.length > 0 ? "pb-2.5 md:pb-3" : "pb-5 md:pb-6"
      }`}
    >
      <span className="flex min-h-12 items-center justify-between gap-3">
        <span className="min-w-0 font-(family-name:--font-family-poppins) text-xl leading-7 font-bold wrap-break-word md:text-2xl md:leading-8">
          <Trans>Wszystkie quizy</Trans>
        </span>
        <HomeQuizzesTileArrow size="card" />
      </span>
      <ul className="mt-auto flex">
        <QuizFactChip icon={gridIcon} label={countLabel} tone="light" />
      </ul>
    </span>
    {pictures.length > 0 && <HomeQuizzesTilePeek pictures={pictures} />}
  </Link>
);
