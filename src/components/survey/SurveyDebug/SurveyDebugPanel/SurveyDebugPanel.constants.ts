// The panel follows the questionnaire on a narrow screen, so it never covers
// a question, and stands beside it on a wide one, where the column of the
// quiz leaves room on both sides. The dashed border marks it as a developer
// tool, not part of the quiz.
export const PANEL_CLASS_NAME =
  "mt-4 flex w-full flex-col gap-4 rounded-3xl border-2 border-dashed border-gi-orange bg-white p-4 text-sm text-gi-light-primary xl:fixed xl:top-24 xl:right-4 xl:z-40 xl:mt-0 xl:max-h-[calc(100dvh-8rem)] xl:w-88 xl:overflow-y-auto";
