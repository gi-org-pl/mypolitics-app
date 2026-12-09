// How one view of the app gives way to the next on the path of a taker - the
// home page and the list of quizzes, the landing page of a quiz, its
// questionnaire and the result - with the browser's View Transitions: the
// old view is captured, the new one is drawn, and the stylesheet
// (`src/index.css`) moves from one picture to the other. Where the browser
// cannot, and where motion is reduced or stopped, the view is swapped at once.

// The attribute of the root element that tells the stylesheet how the view on
// screen came: its value is a `PageTransitionKind`.
export const PAGE_TRANSITION_ATTRIBUTE = "data-page-transition";

// The name of the header while a view gives way to another: it is captured on
// its own, so it stays where it is while the content under it moves.
export const HEADER_TRANSITION_NAME = "site-header";

// The class of the picture of a quiz that grows from its card into the band of
// its landing page, and shrinks back on the way out. Every quiz has a name of
// its own (`toQuizTransitionName`); the stylesheet styles them by this class.
export const QUIZ_TRANSITION_CLASS = "quiz-hero";

// The prefix of the name of a quiz's picture.
export const QUIZ_TRANSITION_NAME_PREFIX = "quiz-";

// The address of a questionnaire and of a result: a result reached from a
// questionnaire is revealed (the kind "reveal").
export const SURVEY_ROUTE_PATTERN = "/surveys/:quizSlug";
export const RESULT_ROUTE_PATTERN = "/results/:resultId";
export const QUIZ_LANDING_ROUTE_PATTERN = "/quizzes/:quizSlug";
