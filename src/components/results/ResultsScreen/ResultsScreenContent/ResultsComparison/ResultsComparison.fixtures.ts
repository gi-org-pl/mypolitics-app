import { ComparisonMode } from "@/types/comparison";
import type { Orientation } from "@/types/orientation";
import type { QuizResult } from "@/types/results";
import type { Survey, SurveyResult } from "@/types/survey";
import { getOfferedOrientations } from "@/utils/comparison/getOfferedOrientations";
import { createLinkedComparison } from "@/utils/comparison/link/createLinkedComparison";
import { addComparedPerson } from "@/utils/comparison/people/addComparedPerson";
import { createStoredComparison } from "@/utils/comparison/people/createStoredComparison";
import {
  identityFriendResult,
  identityQuizResult,
  identityResultQuiz,
} from "@/utils/result-modules/identityQuizResult.fixtures";
import { friendQuizResult } from "@/utils/result-modules/resolvedModules.fixtures";
import { resolveResult } from "@/utils/result-modules/resolveResult";
import {
  moduleQuiz,
  moduleQuizResult,
} from "@/utils/result-modules/resolveResult.fixtures";

import { INITIAL_COMPARISON_STATE } from "./ResultsComparison.constants";
import {
  type ChoosingState,
  type ComparingState,
  type ComparisonContext,
  ComparisonStatus,
  type FetchingState,
  type FriendNamer,
  FriendRefusal,
  type RefusedState,
} from "./ResultsComparison.types";
import { toFriendsState } from "./utils/friend/toFriendsState";
import { toPagePerson } from "./utils/friend/toPagePerson";
import { toComparingState } from "./utils/transitions/toComparingState";

// Two sides of a comparison for the stories and the tests of the tab. Nothing
// here is read from the API, and the people are made up.

export const TAKER_ID = "3f0c2a52-6f7b-4d53-9a55-0d5f1b9f3c11";
export const FRIEND_ID = "5218cde2-beac-4234-a0a7-c72f46e979a8";
export const FRIEND_NAME = "Znajomy";
export const SECOND_FRIEND_ID = "0b9f3c1e-5a7d-4e2b-9c41-7f6a2d8e1b35";

// The default names of friends, as the app gives them in Polish.
export const nameFriend: FriendNamer = (letter) =>
  letter ? `${FRIEND_NAME} ${letter}` : FRIEND_NAME;

// Friends as this browser keeps them, in the order of the identifiers.
const toStored = (ids: string[]) =>
  ids.reduce(
    (stored, id) => addComparedPerson(stored, id, 5),
    createStoredComparison(ComparisonMode.Friend),
  );

const toResult = (
  survey: Survey,
  result: QuizResult,
  id: string,
): SurveyResult => ({ ...result, id, isCalculated: true, surveyId: survey.id });

const toTaker = (survey: Survey, result: QuizResult): ComparisonContext => ({
  survey,
  result: toResult(survey, result, TAKER_ID),
  resolved: resolveResult(survey, result),
});

// The quiz that has one record of every module type: its taker, and a friend
// with another result of it.
export const moduleTaker = toTaker(moduleQuiz, moduleQuizResult);

// The same result opened by someone else than its taker.
export const otherTaker: ComparisonContext = {
  ...moduleTaker,
  pagePerson: toPagePerson(TAKER_ID, nameFriend),
};

export const moduleFriendResult = toResult(
  moduleQuiz,
  friendQuizResult,
  FRIEND_ID,
);

export const moduleOrientations: Orientation[] =
  getOfferedOrientations(moduleQuiz);

// A second friend of that quiz, who answered as the taker did.
export const moduleSecondFriendResult = toResult(
  moduleQuiz,
  moduleQuizResult,
  SECOND_FRIEND_ID,
);

export const friendComparison: ComparingState = toFriendsState(
  [moduleFriendResult],
  toStored([FRIEND_ID]),
  moduleTaker,
  nameFriend,
);

// The taker compared with both friends: "Znajomy A" and "Znajomy B".
export const groupComparison: ComparingState = toFriendsState(
  [moduleFriendResult, moduleSecondFriendResult],
  toStored([FRIEND_ID, SECOND_FRIEND_ID]),
  moduleTaker,
  nameFriend,
);

// The taker with five friends, the most a comparison takes, lettered A to E
// and answering in turn as the first friend and as the taker did.
const LARGE_GROUP_IDS = [
  FRIEND_ID,
  SECOND_FRIEND_ID,
  "7c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
  "8d2e3f4a-5b6c-4d7e-9f8a-0b1c2d3e4f5a",
  "9e3f4a5b-6c7d-4e8f-8a9b-1c2d3e4f5a6b",
];

export const largeGroupComparison: ComparingState = toFriendsState(
  LARGE_GROUP_IDS.map((id, index) =>
    toResult(
      moduleQuiz,
      index % 2 === 0 ? friendQuizResult : moduleQuizResult,
      id,
    ),
  ),
  toStored(LARGE_GROUP_IDS),
  moduleTaker,
  nameFriend,
);

// A link of the taker and both friends opened by someone who is not in it:
// the result of the page goes by the letter A, the friends by B and C.
export const linkedComparison: ComparingState = toFriendsState(
  [moduleFriendResult, moduleSecondFriendResult],
  createLinkedComparison([
    { resultId: TAKER_ID },
    { resultId: FRIEND_ID },
    { resultId: SECOND_FRIEND_ID },
  ]),
  moduleTaker,
  nameFriend,
);

// An orientation of that quiz with answers to 3 of its 5 questions: below
// 80%, compared question by question only.
export const partialOrientation = moduleOrientations.find(
  ({ id }) => id === "socialist",
) as Orientation;

// One with answers to 4 of the 5: placed on the modules by its answers.
export const coveredOrientation = moduleOrientations.find(
  ({ id }) => id === "liberal",
) as Orientation;

// The taker compared with the partial orientation.
export const orientationComparison: ComparingState = toComparingState(
  { mode: ComparisonMode.Orientation, orientation: partialOrientation },
  moduleTaker,
);

// The identity quiz: a taker who is a green progressive, and a friend who is
// a conservative libertarian.
export const identityTaker = toTaker(identityResultQuiz, identityQuizResult);

export const identityOrientations: Orientation[] =
  getOfferedOrientations(identityResultQuiz);

export const identityFriendComparison: ComparingState = toFriendsState(
  [toResult(identityResultQuiz, identityFriendResult, FRIEND_ID)],
  toStored([FRIEND_ID]),
  identityTaker,
  nameFriend,
);

// The taker of the identity quiz compared with the first orientation the quiz
// offers.
export const identityOrientationComparison: ComparingState = toComparingState(
  { mode: ComparisonMode.Orientation, orientation: identityOrientations[0] },
  identityTaker,
);

const toGlyphUrl = (shape: string): string =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white">${shape}</svg>`,
  )}`;

// Four orientations as the design draws its example list: each with a colour
// and a white glyph.
export const exampleOrientations: Orientation[] = [
  {
    id: "progressivism",
    type: "ideology",
    name: "Progresywizm",
    color: "#9b59b6",
    imageUrl: toGlyphUrl(
      '<path d="M6 15l4-4 3 3 5-6v3h1V7h-4v1h2l-4 5-3-3-5 5z"/>',
    ),
  },
  {
    id: "traditionalism",
    type: "ideology",
    name: "Tradycjonalizm",
    color: "#1abc9c",
    imageUrl: toGlyphUrl('<path d="M8 6h8v2l-3 4 3 4v2H8v-2l3-4-3-4z"/>'),
  },
  {
    id: "interventionism",
    type: "ideology",
    name: "Interwencjonizm",
    color: "#e74c3c",
    imageUrl: toGlyphUrl('<circle cx="12" cy="12" r="5"/>'),
  },
  {
    id: "free-market",
    type: "ideology",
    name: "Wolny rynek",
    color: "#2ecc71",
    imageUrl: toGlyphUrl('<rect x="6" y="8" width="12" height="8" rx="1"/>'),
  },
];

// The states of the choice.
export const choosingFriend: ChoosingState = INITIAL_COMPARISON_STATE;

export const choosingOrientation: ChoosingState = {
  ...INITIAL_COMPARISON_STATE,
  mode: ComparisonMode.Orientation,
};

export const choosingWithInvalidId: ChoosingState = {
  ...INITIAL_COMPARISON_STATE,
  friendId: "5218cde2-beac",
};

export const fetchingFriend: FetchingState = {
  status: ComparisonStatus.Fetching,
  mode: ComparisonMode.Friend,
  friendId: FRIEND_ID,
  requestedId: FRIEND_ID,
};

const toRefused = (refusal: FriendRefusal, friendId: string): RefusedState => ({
  status: ComparisonStatus.Refused,
  mode: ComparisonMode.Friend,
  friendId,
  refusal,
});

export const refusedOwn = toRefused(FriendRefusal.Own, TAKER_ID);
export const refusedOtherSurvey = toRefused(
  FriendRefusal.OtherSurvey,
  FRIEND_ID,
);
export const refusedUnreadable = toRefused(FriendRefusal.Unreadable, FRIEND_ID);
