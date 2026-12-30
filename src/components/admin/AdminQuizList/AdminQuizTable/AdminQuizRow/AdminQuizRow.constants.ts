// The surface of a row, which its title link covers. The keyboard focus of
// the link is drawn inside the row, as the rows touch.
export const ROW_CLASS_NAME =
  "relative flex flex-col gap-1.5 px-3 py-2.5 transition-colors group-first/row:max-xl:rounded-t-[19px] hover:bg-gi-ash/60 has-[[data-my-quiz-action]:focus-visible]:outline-2 has-[[data-my-quiz-action]:focus-visible]:-outline-offset-4 has-[[data-my-quiz-action]:focus-visible]:outline-solid has-[[data-my-quiz-action]:focus-visible]:outline-gi-primary xl:grid xl:min-h-17 xl:grid-cols-(--columns) xl:items-center xl:gap-x-4 xl:px-4 xl:py-2";

// The last row follows the rounded corners of the table, with its versions
// open or not.
export const LAST_ROW_CLASS_NAME = "group-last/row:rounded-b-[19px]";
