import { msg } from "@lingui/core/macro";
import eurowyborczyLogo from "@/assets/icons/quiz-logo-eurowyborczy-2024.svg";
import radarLogo from "@/assets/icons/quiz-logo-warszawski-radar-wyborczy.svg";
import wyborczyLogo from "@/assets/icons/quiz-logo-wyborczy-2023.svg";

import { ILLUSTRATION_STEP_MS } from "@/constants/illustration";
import type { QuizLogo } from "@/types/quiz-logo";

// The column every section of the landing page of a quiz is laid out in: at
// most 1200 px wide and centred, with 16 px at the sides on a phone and 32 px
// from the tablet up. The bands themselves run the full width of the page.
export const QUIZ_LANDING_CONTAINER_CLASS_NAME =
  "relative mx-auto box-content max-w-300 px-4 md:px-8";

// The quizzes whose landing page shows their logo, in white, in place of
// their name, by slug, each with the name it stands for.
export const QUIZ_LANDING_LOGOS: Record<string, QuizLogo> = {
  "wyborczy-2023": { url: wyborczyLogo, name: msg`Wyborczy 2023` },
  "eurowyborczy-2024": { url: eurowyborczyLogo, name: msg`Eurowyborczy 2024` },
  "warszawski-radar-wyborczy": {
    url: radarLogo,
    name: msg`Warszawski Radar Wyborczy`,
  },
};

// The illustrations of the learn section run by themselves and say one thing
// each, so a step lasts half of a module illustration's step and a run takes
// 3-5 s; the comparison's steps are a little longer, for its walk.
export const QUIZ_LEARN_STEP_MS = ILLUSTRATION_STEP_MS / 2;
export const QUIZ_LEARN_COMPARISON_STEP_MS = 900;
// The illustrations play in a loop (the owner's feedback, #606): they rest
// this long on their last frame, the one that says the most, and start again.
export const QUIZ_LEARN_LOOP_REST_MS = 2400;

// How the parts of those illustrations move: eased in and out (as
// `easeInOutCubic`), and not at all under reduced motion. A part that comes in
// or changes takes 300 ms, the pieces of the identity 500 ms, the markers of
// the comparison 700 ms. Every class name is written out in full, so that
// Tailwind finds it.
export const QUIZ_LEARN_MOVE_CLASS_NAME =
  "transition-[opacity,translate,scale,transform] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none";
export const QUIZ_LEARN_GATHER_CLASS_NAME =
  "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none";
export const QUIZ_LEARN_WALK_CLASS_NAME =
  "transition-[left] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none";

// The attribute that marks what the sticky bar of a phone gives way to: the
// start links of the landing page, and the funding marking at its end, which
// it must not cover.
export const STICKY_START_YIELD_ATTRIBUTE = "data-sticky-start-yield";
