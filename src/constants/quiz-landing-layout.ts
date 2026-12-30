// The layout of the first sections of the landing page of a quiz, shared by
// the sections and their skeletons (`QuizLandingLoading`,
// `QuizLandingContentSkeleton`), so that the page does not move when the quiz
// arrives.

// The dark band of the name: its column, the lines of its name, its facts and
// the row of orientations at its edge.
export const QUIZ_BAND_CLASS_NAME =
  "relative w-full overflow-hidden bg-mp-dark-teal";
export const QUIZ_BAND_SPACE_CLASS_NAME =
  "flex min-h-58 items-center pt-6 pb-8 md:min-h-52 md:pt-14 md:pb-10";
export const QUIZ_BAND_TEXT_CLASS_NAME =
  "flex min-w-0 flex-col items-start gap-6 md:max-w-240";
export const QUIZ_BAND_TITLE_CLASS_NAME =
  "text-4xl leading-11 md:text-[56px] md:leading-16";
export const QUIZ_BAND_NAME_CLASS_NAME =
  "font-(family-name:--font-family-poppins) font-bold wrap-break-word text-white";
export const QUIZ_BAND_FACTS_CLASS_NAME = "flex flex-wrap gap-2";
export const QUIZ_BAND_ROW_CLASS_NAME =
  "mx-auto w-full max-w-300 mask-x-from-90%";

// What the quiz is: the column of its description.
export const QUIZ_ABOUT_CLASS_NAME = "w-full bg-white py-10 md:py-14";
export const QUIZ_ABOUT_COLUMNS_CLASS_NAME =
  "flex flex-col gap-6 md:gap-8 lg:flex-row lg:justify-between lg:gap-12";
export const QUIZ_ABOUT_DESCRIPTION_CLASS_NAME =
  "flex max-w-180 min-w-0 flex-col gap-4";
export const QUIZ_ABOUT_PARAGRAPH_CLASS_NAME =
  "text-base leading-5.5 md:text-lg md:leading-6.5";

// The examples of its results: their heading and the picker over the poster.
export const QUIZ_EXAMPLES_CLASS_NAME =
  "relative w-full overflow-hidden py-16 md:py-28";
export const QUIZ_EXAMPLES_COLUMN_CLASS_NAME =
  "flex flex-col items-center gap-8 md:gap-10";
export const QUIZ_EXAMPLES_HEADING_CLASS_NAME =
  "text-center font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12";
export const QUIZ_EXAMPLES_PICKER_CLASS_NAME =
  "flex flex-wrap justify-center gap-4 py-1 md:gap-3";
