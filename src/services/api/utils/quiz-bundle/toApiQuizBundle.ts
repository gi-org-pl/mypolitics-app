import {
  type ApiQuizExport,
  type ApiQuizExportSurvey,
  apiQuizExportSchema,
} from "@/services/api/schemas/apiQuizExport";
import {
  type BundleAxis,
  type BundleCategory,
  type BundleOrientation,
  type BundleQuestion,
  type BundleText,
  type QuizBundle,
  quizBundleSchema,
} from "@/services/api/schemas/quizBundle";
import type {
  ApiQuizBundleOverrides,
  QuizBundleImages,
} from "@/types/quiz-mock";
import type { OwnResultModule } from "@/types/results";

import { moveAnswerPoints } from "./moveAnswerPoints";
import { toBundleImage } from "./toBundleImage";
import { toBundleImages } from "./toBundleImages";

type Language = keyof BundleText;

// A text in each language of the export that has one; null when none has.
// The texts are kept as the API holds them, packed JSON included: the app
// reads the packed fields of an orientation or a category the same way
// whichever source it came from.
const toText = (
  values: ReadonlyArray<readonly [string, string | null | undefined]>,
): BundleText | null => {
  const entries = values.filter(
    (entry): entry is [string, string] =>
      typeof entry[1] === "string" && entry[1].trim() !== "",
  );

  return entries.length > 0
    ? (Object.fromEntries(entries) as BundleText)
    : null;
};

// The records of one kind in every language of the export, by identifier.
const indexByLanguage = <Item extends { id: string }>(
  surveys: Readonly<Record<string, ApiQuizExportSurvey>>,
  pick: (survey: ApiQuizExportSurvey) => readonly Item[],
): ((id: string) => Array<readonly [string, Item | undefined]>) => {
  const indexes = Object.entries(surveys).map(
    ([language, survey]) =>
      [language, new Map(pick(survey).map((item) => [item.id, item]))] as const,
  );

  return (id) => indexes.map(([language, index]) => [language, index.get(id)]);
};

const textOf = <Item>(
  translations: Array<readonly [string, Item | undefined]>,
  read: (item: Item) => string | null,
) =>
  toText(
    translations.map(([language, item]) => [
      language,
      item === undefined ? undefined : read(item),
    ]),
  );

// The upload bundle of a quiz the app takes from the API, made from its
// export (`api-<slug>.json`) in the shape of the bundles of the old site's
// quizzes: the bodies that create it in the API, with the app's own list of
// the quiz as its result sections (each without its identifier) and the
// decisions taken since the quiz was published applied to its data:
//
// - every image is an address on the app's own image host, and an old icon
//   of the identity quiz is the id of the icon of the set it stands for
//   (`toBundleImage`), images inside packed JSON included;
// - an orientation given a file of the asset library gets its address as
//   its image (`toBundleImages`), as in the bundles of the old site's quizzes;
// - an axis is renamed where `overrides.axisNames` says so, and an orientation
//   where `overrides.orientationNames` does;
// - the points of an answer go to another orientation where
//   `overrides.answerPoints` says so (`moveAnswerPoints`).
//
// The bundle's tags are the ones given, which the generators take from
// `toQuizApiTags`, so that they come from the one dictionary.
//
// The identifiers of the orientations, categories, questions and axes are
// kept, so the list and the results already handed in point at the same
// records. A survey's own identifier, its version, the answers' identifiers
// and the question order numbers are the API's to give, so the bundle holds
// none (the export keeps them). A quiz whose survey already has result
// sections in the API, or an export that does not fit its schema, throws, as
// does a bundle the API would not take.
export const toApiQuizBundle = (
  exportFile: unknown,
  resultModules: readonly OwnResultModule[],
  overrides: ApiQuizBundleOverrides = {},
  tags: readonly string[] = [],
  images: QuizBundleImages = {},
  tileColors: Readonly<Record<string, string>> = {},
): QuizBundle => {
  const { project, surveys, resultSections }: ApiQuizExport =
    apiQuizExportSchema.parse(exportFile);
  const survey = surveys[project.defaultLanguage];

  if (!survey) {
    throw new Error(
      `The export has no survey in its default language ${project.defaultLanguage}`,
    );
  }

  if (Object.values(resultSections).some((sections) => sections.length > 0)) {
    throw new Error(
      "The survey has result sections in the API: they win over the app's list, so export them into the bundle first",
    );
  }

  const orientationTexts = indexByLanguage(surveys, (s) => s.orientations);
  const categoryTexts = indexByLanguage(surveys, (s) => s.categories);
  const questionTexts = indexByLanguage(surveys, (s) => s.questions);
  const answerTexts = indexByLanguage(surveys, (s) =>
    s.questions.flatMap(({ possibleAnswers }) => possibleAnswers),
  );
  const surveyTexts = Object.entries(surveys);

  const required = (text: BundleText | null, what: string): BundleText => {
    if (!text) throw new Error(`${what} has no text in any language`);

    return text;
  };

  const ownOrientations = survey.orientations.map(
    (orientation): BundleOrientation => {
      const translations = orientationTexts(orientation.id);
      const newName = overrides.orientationNames?.[orientation.id];
      const generalName = {
        ...required(
          textOf(translations, ({ generalName }) => generalName),
          `The orientation ${orientation.id}`,
        ),
        ...(newName === undefined ? {} : { pl: newName }),
      };

      return {
        id: orientation.id,
        type: orientation.type,
        generalName,
        description:
          textOf(translations, ({ description }) => description) ?? generalName,
        color: orientation.color ?? "",
        logoUrl: toBundleImage(orientation.logoUrl),
        ...(orientation.avatar ? { avatar: orientation.avatar } : {}),
        explanation: textOf(translations, ({ explanation }) => explanation),
        linkedOrientations: orientation.linkedOrientations,
      };
    },
  );
  const orientations = toBundleImages(ownOrientations, images, tileColors);

  const unknownOrientations = Object.keys(
    overrides.orientationNames ?? {},
  ).filter((id) => !orientations.some((orientation) => orientation.id === id));

  if (unknownOrientations.length > 0) {
    throw new Error(
      `No orientation ${unknownOrientations.join(", ")} to rename`,
    );
  }

  const categories = survey.categories.map(
    (category): BundleCategory => ({
      id: category.id,
      name: required(
        textOf(categoryTexts(category.id), ({ name }) => name),
        `The category ${category.id}`,
      ),
      weight: category.weight,
    }),
  );

  const questions = moveAnswerPoints(
    survey.questions,
    overrides.answerPoints ?? [],
  )
    .sort((first, second) => first.position - second.position)
    .map((question): BundleQuestion => {
      const translations = questionTexts(question.id);

      return {
        id: question.id,
        categoryId: question.categoryId,
        text: required(
          textOf(translations, ({ text }) => text),
          `The question ${question.id}`,
        ),
        explanation: textOf(translations, ({ explanation }) => explanation),
        answerType: question.answerType,
        possibleAnswers: question.possibleAnswers.map((answer) => ({
          text: required(
            textOf(answerTexts(answer.id), ({ text }) => text),
            `The answer ${answer.id}`,
          ),
          weight: answer.weight,
          orientationIds: answer.orientationIds,
        })),
      };
    });

  const axes = [...survey.axis]
    .sort((first, second) => first.position - second.position)
    .map(
      (axis): BundleAxis => ({
        id: axis.id,
        name: overrides.axisNames?.[axis.id] ?? axis.name,
        description: axis.description,
        type: axis.type,
        positiveOrientations: axis.positiveOrientations,
        negativeOrientations: axis.negativeOrientations,
      }),
    );

  const unknownAxes = Object.keys(overrides.axisNames ?? {}).filter(
    (id) => !axes.some((axis) => axis.id === id),
  );

  if (unknownAxes.length > 0) {
    throw new Error(`No axis ${unknownAxes.join(", ")} to rename`);
  }

  const languages = survey.supportedLanguages as Language[];

  return quizBundleSchema.parse({
    project: {
      name: { [project.defaultLanguage]: project.name },
      defaultLanguage: project.defaultLanguage,
      supportedLanguages: project.supportedLanguages,
    },
    survey: {
      title: required(
        toText(surveyTexts.map(([language, { title }]) => [language, title])),
        "The survey",
      ),
      description: required(
        toText(
          surveyTexts.map(([language, { description }]) => [
            language,
            description,
          ]),
        ),
        "The survey",
      ),
      type: survey.type,
      isPublic: survey.isPublic,
      logoUrl: toBundleImage(survey.logoUrl),
      imageUrl: toBundleImage(survey.imageUrl),
      averageFinishTime: survey.averageFinishTime,
      categories,
      orientations,
      questions,
      supportedLanguages: languages,
      defaultLanguage: survey.defaultLanguage,
    },
    axes,
    resultSections: resultModules.map(({ id: _id, ...section }) => section),
    tags,
  });
};
