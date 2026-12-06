// How many pictures of quizzes peek from the bottom edge of the tile: more
// than its widest cell holds, so that both edges cut one.
export const PEEK_LENGTH = 9;

// How many pictures stand in the stack of the phone row.
export const STACK_LENGTH = 3;

// Each picture shows another orientation of its quiz than the one the quiz
// opens with, as several quizzes open with the same symbol: picture i shows
// the orientation i * 5 + 2 of its quiz.
export const ORIENTATION_STEP = 5;
export const ORIENTATION_START = 2;
