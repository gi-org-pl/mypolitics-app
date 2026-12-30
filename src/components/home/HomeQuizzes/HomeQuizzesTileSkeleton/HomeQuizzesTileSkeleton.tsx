import { SkeletonChips } from "@/components/shared/SkeletonChips/SkeletonChips";
import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";
import { SkeletonSweep } from "@/components/shared/SkeletonSweep/SkeletonSweep";
import { SkeletonText } from "@/components/shared/SkeletonText/SkeletonText";
import {
  QUIZ_CARD_FACTS_CLASS_NAMES,
  QUIZ_CARD_HEAD_CLASS_NAME,
  QUIZ_CARD_TITLE_CLASS_NAMES,
  QUIZ_GRID_LAYOUT_CLASS_NAMES,
  QUIZ_ROW_CLASS_NAME,
  QUIZ_ROW_TEXT_CLASS_NAME,
  QUIZ_TILE_BODY_CLASS_NAME,
  QUIZ_TILE_CLASS_NAME,
  QUIZ_TILE_PEEK_SPACE_CLASS_NAME,
} from "@/constants/quiz-card";

import { HOME_QUIZZES_STACK_CLASS_NAMES } from "../HomeQuizzes.constants";
import {
  PEEK_COUNT,
  SKELETON_INDEX,
} from "./HomeQuizzesTileSkeleton.constants";

// The place of the tile of all quizzes while the quizzes are read: like the
// tile, light among the dark ones, with square pictures at its bottom edge,
// or a row with its fanned stack on a phone.
export const HomeQuizzesTileSkeleton = () => (
  <>
    <div className={QUIZ_GRID_LAYOUT_CLASS_NAMES.row}>
      <div className={`${QUIZ_ROW_CLASS_NAME} overflow-hidden`}>
        <span className="relative block h-16 w-20.5 shrink-0">
          {HOME_QUIZZES_STACK_CLASS_NAMES.map((position) => (
            <SkeletonShape
              key={position}
              tone="light"
              className={`absolute size-11 rounded-xl ring-2 ring-gi-ash ${position}`}
            />
          ))}
        </span>
        <div className={QUIZ_ROW_TEXT_CLASS_NAME}>
          <div className={QUIZ_CARD_TITLE_CLASS_NAMES.row}>
            <SkeletonText tone="light" lines={["w-4/5"]} />
          </div>
          <div className="text-sm leading-5">
            <SkeletonText tone="light" lines={["w-2/5"]} />
          </div>
        </div>
        <SkeletonShape tone="light" className="size-10 rounded-full" />
        <SkeletonSweep tone="light" index={SKELETON_INDEX} />
      </div>
    </div>
    <div className={QUIZ_GRID_LAYOUT_CLASS_NAMES.tile}>
      <div
        className={`${QUIZ_TILE_CLASS_NAME} border border-gi-light-gray-dark bg-gi-ash`}
      >
        <div
          className={`${QUIZ_TILE_BODY_CLASS_NAME} ${QUIZ_TILE_PEEK_SPACE_CLASS_NAME}`}
        >
          <div className={QUIZ_CARD_HEAD_CLASS_NAME}>
            <div className={`${QUIZ_CARD_TITLE_CLASS_NAMES.tile} flex-1`}>
              <SkeletonText tone="light" lines={["w-4/5"]} />
            </div>
            <SkeletonShape tone="light" className="size-12 rounded-full" />
          </div>
          <SkeletonChips
            tone="light"
            widths={["w-28"]}
            className={QUIZ_CARD_FACTS_CLASS_NAMES.tile}
          />
        </div>
        <span className="relative block h-8 w-full shrink-0 overflow-hidden">
          <span className="absolute top-2.5 left-1/2 flex -translate-x-1/2 gap-2.5">
            {Array.from({ length: PEEK_COUNT }, (_, index) => (
              <SkeletonShape
                key={index}
                tone="light"
                className="size-11 rounded-xl"
              />
            ))}
          </span>
          <span className="absolute inset-y-0 left-0 w-18 bg-linear-to-r from-gi-ash to-transparent" />
          <span className="absolute inset-y-0 right-0 w-18 bg-linear-to-l from-gi-ash to-transparent" />
        </span>
        <SkeletonSweep tone="light" index={SKELETON_INDEX} />
      </div>
    </div>
  </>
);
