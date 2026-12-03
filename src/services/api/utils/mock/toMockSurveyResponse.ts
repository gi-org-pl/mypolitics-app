import legacyQuiz from "./quiz-data-MiJtqsNoK.json";
import legacyEffects from "./quiz-effects-MiJtqsNoK.json";

// The quiz "Test męskości" of the old site, in the shape GET /v1/survey/{id}
// would send it, for the local mock of the API only.
//
// Two files of the old site are its source. `quiz-data-MiJtqsNoK.json` is what
// quiz-conversion-bot writes for the slug `-MiJtqsNoK`: the texts, the
// orientations and the axes. The bot reads only the custom answers of a
// question, and every question of this quiz is a "for and against" one, so it
// leaves every question without answers. `quiz-effects-MiJtqsNoK.json` holds
// the rest, read from the same GraphQL API: what agreeing and disagreeing with
// each question adds to, and the six types of man the old site ranked the
// taker against, which it called parties.
//
// The old site wrote a text in each language; the API sends one, so the
// Polish one is taken, the only language the quiz is written in.

interface LegacyText {
  pl: string | null;
}

interface LegacySide {
  ideologies: { id: string }[];
  parties: { id: string }[];
}

// Each answer of the scale scores the side it agrees with, the strong ones
// twice as much. The wordings are the ones the app reads the steps from.
const SCALE = [
  { text: "Zdecydowanie za", weight: 2, side: "agree" },
  { text: "Częściowo za", weight: 1, side: "agree" },
  { text: "Częściowo przeciw", weight: 1, side: "disagree" },
  { text: "Zdecydowanie przeciw", weight: 2, side: "disagree" },
] as const;

const toText = (text: LegacyText | null | undefined): string | null =>
  text?.pl ?? null;

const toSideIds = (side: LegacySide): string[] => [
  ...side.ideologies.map(({ id }) => id),
  ...side.parties.map(({ id }) => id),
];

export const toMockSurveyResponse = () => {
  const surveyId = legacyQuiz.id;
  const effects = new Map(
    legacyEffects.questions.map(({ id, effects }) => [id, effects]),
  );
  const names = new Map(
    legacyQuiz.orientations.map(({ id, generalName }) => [
      id,
      toText(generalName),
    ]),
  );

  // The orientations of the old quiz: its ideologies - the poles of the axes
  // and the traits - and its six types of man, which are identities here.
  const orientations = [
    ...legacyQuiz.orientations.map((orientation) => ({
      id: orientation.id,
      type: "IDEOLOGY",
      color: orientation.color,
      logoUrl: orientation.logoUrl,
      generalName: toText(orientation.generalName),
      description: toText(orientation.description),
      explanation: null,
      linkedOrientations: [],
      surveyId,
    })),
    ...legacyEffects.parties.map((party) => ({
      id: party.id,
      type: "IDENTITY",
      color: party.color,
      logoUrl: party.logoUrl,
      generalName: party.name,
      description: null,
      explanation: null,
      linkedOrientations: [],
      surveyId,
    })),
  ];

  // The old site drew the left orientation of an axis on the left; the app
  // draws the negative side there.
  const axis = legacyQuiz.axes.map((legacyAxis) => {
    const left = legacyAxis.positiveOrientations;
    const right = legacyAxis.negativeOrientations;

    return {
      id: legacyAxis.id,
      name: JSON.stringify({
        name: `${names.get(left)}-${names.get(right)}`,
        isMain: true,
      }),
      type: "axis",
      description: null,
      negativeOrientations: [left],
      positiveOrientations: [right],
    };
  });

  const questions = legacyQuiz.questions.flatMap((question) => {
    const questionEffects = effects.get(question.id);

    if (!questionEffects) return [];

    return [
      {
        id: question.id,
        surveyId,
        categoryId: null,
        text: toText(question.text),
        explanation: toText(question.explanation),
        answerType: "AGREE_OR_DISAGREE",
        status: "LIVE",
        possibleAnswers: SCALE.map(({ text, weight, side }, index) => ({
          id: `${question.id}-a${index + 1}`,
          text,
          weight,
          questionId: question.id,
          orientationIds: toSideIds(questionEffects[side]),
        })),
      },
    ];
  });

  return {
    id: surveyId,
    title: toText(legacyQuiz.title),
    description: toText(legacyQuiz.description),
    createdAt: legacyQuiz.createdAt,
    type: legacyQuiz.type,
    isPublic: legacyQuiz.isPublic,
    averageFinishTime: legacyQuiz.averageFinishTime,
    version: null,
    algorithm: null,
    authors: [],
    defaultLanguage: "pl",
    supportedLanguages: ["pl"],
    orientations,
    categories: [],
    axis,
    questions,
  };
};
