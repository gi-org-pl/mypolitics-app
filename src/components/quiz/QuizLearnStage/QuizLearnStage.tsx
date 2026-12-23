import type { QuizLearnStageProps } from "./QuizLearnStage.types";

// The stage of an illustration of the learn section: an ash rectangle of
// 4:3 with rounded corners, as wide as its parent. It is one image for
// assistive technology, described by its label. It is drawn with the app's
// real components, so the drawing is inert: nothing in it takes the focus.
export const QuizLearnStage = ({
  label,
  children,
  ref,
}: QuizLearnStageProps) => (
  <div
    ref={ref}
    role="img"
    aria-label={label}
    className="relative flex aspect-[4/3] w-full min-w-0 items-center justify-center overflow-hidden rounded-4xl bg-gi-ash p-5 md:p-8"
  >
    <div inert className="flex w-full min-w-0 items-center justify-center">
      {children}
    </div>
  </div>
);
