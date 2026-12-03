import type { ResultInput } from "@/types/survey";
import { MOCK_MUSIC_PREFERENCES_DATA } from "./music-preferences-data";

// The export has no answer options or scoring, so both are illustrative.
export const MOCK_MUSIC_PROJECT_ID = "d8a6c9e0-0600-4000-8000-000000000001";
export const MOCK_MUSIC_SURVEY_ID = MOCK_MUSIC_PREFERENCES_DATA.surveyId;

const ANSWER_CHOICES = [
  {
    id: "strongly-for",
    text: "Zdecydowanie za",
    weight: 4,
    side: "positive",
  },
  { id: "for", text: "Częściowo za", weight: 2, side: "positive" },
  { id: "against", text: "Częściowo przeciw", weight: 2, side: "negative" },
  {
    id: "strongly-against",
    text: "Zdecydowanie przeciw",
    weight: 4,
    side: "negative",
  },
] as const;

// The export omits question effects; distribute questions across the available
// axes so different local answers produce different illustrative scores.
const MOCK_QUESTIONS = MOCK_MUSIC_PREFERENCES_DATA.questions.map(
  ({ id, text }, index) => {
    const axis =
      MOCK_MUSIC_PREFERENCES_DATA.axes[
        index % MOCK_MUSIC_PREFERENCES_DATA.axes.length
      ];

    return {
      id,
      positiveOrientationId: axis.positiveOrientationId,
      negativeOrientationId: axis.negativeOrientationId,
      response: {
        id,
        text,
        status: "LIVE",
        answerType: "AGREE_OR_DISAGREE",
        possibleAnswers: ANSWER_CHOICES.map((answer) => ({
          id: `${id}-${answer.id}`,
          text: answer.text,
          weight: answer.weight,
          orientationIds: [
            answer.side === "positive"
              ? axis.positiveOrientationId
              : axis.negativeOrientationId,
          ],
        })),
      },
    };
  },
);

const mockAnswerScores = new Map<
  string,
  { orientationId: string; weight: number }
>();
const mockMaximums = new Map<string, number>();

for (const question of MOCK_QUESTIONS) {
  for (const answer of question.response.possibleAnswers) {
    mockAnswerScores.set(`${question.id}:${answer.id}`, {
      orientationId: answer.orientationIds[0],
      weight: answer.weight,
    });
  }

  for (const orientationId of [
    question.positiveOrientationId,
    question.negativeOrientationId,
  ]) {
    mockMaximums.set(
      orientationId,
      (mockMaximums.get(orientationId) ?? 0) +
        Math.max(...ANSWER_CHOICES.map(({ weight }) => weight)),
    );
  }
}

const RESULT_MODULES = [
  {
    id: "music-preferences-header",
    type: "header",
    position: 0,
    orientationIds: MOCK_MUSIC_PREFERENCES_DATA.orientations.map(
      ({ id }) => id,
    ),
    axisIds: [],
    values: [{ key: "label.compare", value: "Z typem słuchacza" }],
  },
  {
    id: "music-preferences-archetype",
    type: "archetype",
    position: 1,
    column: "end",
    orientationIds: MOCK_MUSIC_PREFERENCES_DATA.orientations.map(
      ({ id }) => id,
    ),
    axisIds: [],
    values: [{ key: "title", value: "Twój typ słuchacza" }],
  },
];

export const MOCK_MUSIC_SURVEY_RESPONSE: unknown = {
  title: MOCK_MUSIC_PREFERENCES_DATA.title,
  type: "OFFICIAL",
  averageFinishTime: MOCK_MUSIC_PREFERENCES_DATA.averageFinishTime,
  algorithm: "local-mock",
  defaultLanguage: "pl",
  supportedLanguages: ["pl"],
  orientations: MOCK_MUSIC_PREFERENCES_DATA.orientations.map(
    ({ id, name, description, color }) => ({
      id,
      type: "IDEOLOGY",
      generalName: name,
      description,
      color,
    }),
  ),
  categories: [],
  axis: MOCK_MUSIC_PREFERENCES_DATA.axes.map(
    ({ id, name, positiveOrientationId, negativeOrientationId }) => ({
      id,
      name: JSON.stringify({ name, isMain: true }),
      type: "axis",
      positiveOrientations: [positiveOrientationId],
      negativeOrientations: [negativeOrientationId],
    }),
  ),
  questions: MOCK_QUESTIONS.map(({ response }) => response),
  resultModules: RESULT_MODULES,
};

const mockResults = new Map<string, ResultInput>();

export const saveMockMusicResult = (input: ResultInput): void => {
  mockResults.set(input.sessionId, input);
};

export const getMockMusicResultResponse = (
  resultId: string,
): unknown | undefined => {
  const input = mockResults.get(resultId);

  if (!input) return undefined;

  const pointsByOrientation = new Map<string, number>();

  for (const answer of input.answers) {
    const score = mockAnswerScores.get(
      `${answer.questionId}:${answer.answerId}`,
    );

    if (score) {
      pointsByOrientation.set(
        score.orientationId,
        (pointsByOrientation.get(score.orientationId) ?? 0) + score.weight,
      );
    }
  }

  return {
    surveyId: MOCK_MUSIC_SURVEY_ID,
    answers: input.answers,
    results: {
      orientations: MOCK_MUSIC_PREFERENCES_DATA.orientations.map(({ id }) => ({
        id,
        points: pointsByOrientation.get(id) ?? 0,
        maxPossible: mockMaximums.get(id) ?? 0,
      })),
    },
  };
};
