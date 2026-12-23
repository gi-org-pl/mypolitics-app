// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { OWN_IMAGE_ORIGIN } from "@/constants/image";
import { ORIENTATION_ICONS } from "@/constants/orientation-icon/orientationIcons";
import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import { QUIZ_FUNDING_TAGS } from "@/constants/quiz-funding-tags";
import { QUIZ_SPECIAL_TAGS, QUIZ_TAGS } from "@/constants/quiz-tags";
import {
  type BundleText,
  type QuizBundle,
  quizBundleSchema,
} from "@/services/api/schemas/quizBundle";
import { toLibraryAssetId } from "@/utils/asset-library/toLibraryAssetId";
import { toQuizApiTags } from "@/utils/quiz-tags/toQuizApiTags";

import { TEMPORARY_DRAFT_QUIZ_TAGS } from "./mocked-quizzes";

// The checks every upload bundle of the folder passes, whichever quiz it is
// and wherever its data came from (the old site or the API), so that every
// one can be uploaded the same way: it is what the API takes, its records
// are told apart by their identifiers - in it and across the bundles, since
// the API keeps them - everything it points at is in it, every image is an
// icon of the set, a file on the app's own image host or a file of the asset
// library (`assets.mypolitics.pl`, also the app's own domain), and every text is
// in every language the quiz supports. Whether the images answer is checked
// by `scripts/quiz-bundles/check-bundle-images.mjs`, which needs the network.

const FOLDER = fileURLToPath(new URL(".", import.meta.url));
const BUNDLE_PATTERN = /^quiz-bundle-(.+)\.json$/;

const bundles = readdirSync(FOLDER)
  .flatMap((name) => {
    const slug = BUNDLE_PATTERN.exec(name)?.[1];

    return slug ? [{ slug, name }] : [];
  })
  .map(({ slug, name }) => ({
    slug,
    data: JSON.parse(readFileSync(join(FOLDER, name), "utf8")) as QuizBundle,
  }));

// The identifiers a bundle sets, by kind.
const toIds = ({ survey, axes }: QuizBundle) => ({
  orientation: survey.orientations.map(({ id }) => id),
  category: survey.categories.map(({ id }) => id),
  question: survey.questions.map(({ id }) => id),
  axis: axes.map(({ id }) => id),
});

const findRepeated = (ids: readonly string[]): string[] =>
  [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))].sort();

// Every reference of a bundle to a record of its own that it does not have.
const findDanglingReferences = ({
  survey,
  axes,
  resultSections,
}: QuizBundle): string[] => {
  const orientations = new Set(survey.orientations.map(({ id }) => id));
  const categories = new Set(survey.categories.map(({ id }) => id));
  const axisIds = new Set(axes.map(({ id }) => id));
  const missing = (where: string, ids: readonly string[], known: Set<string>) =>
    ids.filter((id) => !known.has(id)).map((id) => `${where}: ${id}`);

  return [
    ...survey.orientations.flatMap(({ id, linkedOrientations }) =>
      missing(`orientation ${id} links`, linkedOrientations, orientations),
    ),
    ...survey.questions.flatMap(({ id, categoryId, possibleAnswers }) => [
      ...missing(
        `question ${id} category`,
        categoryId === null ? [] : [categoryId],
        categories,
      ),
      ...possibleAnswers.flatMap(({ orientationIds }) =>
        missing(`question ${id} answer`, orientationIds, orientations),
      ),
    ]),
    ...axes.flatMap(({ id, positiveOrientations, negativeOrientations }) =>
      missing(
        `axis ${id}`,
        [...positiveOrientations, ...negativeOrientations],
        orientations,
      ),
    ),
    ...resultSections.flatMap(
      ({ type, position, orientationIds = [], axisIds: sectionAxes = [] }) => [
        ...missing(
          `section ${position} (${type})`,
          orientationIds,
          orientations,
        ),
        ...missing(`section ${position} (${type})`, sectionAxes, axisIds),
      ],
    ),
  ];
};

// The images a bundle names, each with where: the survey's logo and banner
// and the orientations' images, a packed image (JSON with one per form of
// the name) as each of its images.
const toImages = ({ survey }: QuizBundle) => {
  const unpack = (where: string, image: string | null) => {
    if (image === null) return [];

    try {
      const packed: unknown = JSON.parse(image);

      if (typeof packed === "object" && packed !== null) {
        return Object.entries(packed).map(([form, value]) => ({
          where: `${where} (${form})`,
          image: String(value),
        }));
      }
    } catch {
      // Not packed: a single image.
    }

    return [{ where, image }];
  };

  return [
    ...unpack("survey logo", survey.logoUrl),
    ...unpack("survey banner", survey.imageUrl),
    ...survey.orientations.flatMap(({ id, logoUrl }) =>
      unpack(`orientation ${id}`, logoUrl),
    ),
  ];
};

const isAllowedImage = (image: string) =>
  Object.hasOwn(ORIENTATION_ICONS, image) ||
  image.startsWith(`${OWN_IMAGE_ORIGIN}/`) ||
  toLibraryAssetId(image) !== undefined;

// Every text of a bundle, each with where.
const toTexts = ({ project, survey, resultSections }: QuizBundle) => {
  const texts: Array<{ where: string; text: BundleText | null }> = [
    { where: "project name", text: project.name },
    { where: "survey title", text: survey.title },
    { where: "survey description", text: survey.description },
    ...survey.categories.map(({ id, name }) => ({
      where: `category ${id}`,
      text: name,
    })),
    ...survey.orientations.flatMap(
      ({ id, generalName, description, explanation }) => [
        { where: `orientation ${id} name`, text: generalName },
        { where: `orientation ${id} description`, text: description },
        { where: `orientation ${id} explanation`, text: explanation },
      ],
    ),
    ...survey.questions.flatMap(
      ({ id, text, explanation, possibleAnswers }) => [
        { where: `question ${id}`, text },
        { where: `question ${id} explanation`, text: explanation },
        ...possibleAnswers.map((answer, index) => ({
          where: `question ${id} answer ${index}`,
          text: answer.text,
        })),
      ],
    ),
    ...resultSections.flatMap(({ type, position, copies = [] }) =>
      copies.map(({ key, value }) => ({
        where: `section ${position} (${type}) ${key}`,
        text: value,
      })),
    ),
  ];

  return texts.filter(
    (entry): entry is { where: string; text: BundleText } =>
      entry.text !== null,
  );
};

describe("the upload bundles", () => {
  it("are every quiz's", () => {
    expect(bundles.length).toBeGreaterThan(0);
  });

  describe("across the bundles", () => {
    it("never share an identifier", () => {
      const owners = new Map<string, string[]>();

      for (const { slug, data } of bundles) {
        for (const id of new Set(Object.values(toIds(data)).flat())) {
          owners.set(id, [...(owners.get(id) ?? []), slug]);
        }
      }

      expect([...owners].filter(([, slugs]) => slugs.length > 1)).toEqual([]);
    });
  });

  describe.each(bundles)("given the bundle of $slug", ({ slug, data }) => {
    it("is a bundle the API takes", () => {
      const parsed = quizBundleSchema.safeParse(data);

      expect(parsed.error?.issues ?? []).toEqual([]);
    });

    it("sets each identifier once, whatever the kind", () => {
      const ids = toIds(data);

      expect(
        Object.fromEntries(
          Object.entries(ids).map(([kind, list]) => [kind, findRepeated(list)]),
        ),
      ).toEqual({ orientation: [], category: [], question: [], axis: [] });
      expect(findRepeated(Object.values(ids).flat())).toEqual([]);
    });

    it("points only at its own records", () => {
      expect(findDanglingReferences(data)).toEqual([]);
    });

    it("names only icons of the set, files on the app's own image host and files of the asset library", () => {
      expect(
        toImages(data).filter(({ image }) => !isAllowedImage(image)),
      ).toEqual([]);
    });

    it("carries only tags of the dictionary, and at least one topic", () => {
      const known = [
        ...Object.keys(QUIZ_TAGS),
        ...Object.keys(QUIZ_SPECIAL_TAGS),
        ...Object.keys(QUIZ_FUNDING_TAGS),
      ];

      expect(data.tags.filter((tag) => !known.includes(tag))).toEqual([]);
      expect(
        data.tags.filter((tag) => Object.hasOwn(QUIZ_TAGS, tag)).length,
      ).toBeGreaterThan(0);
    });

    it("carries the tags the app's catalogue gives the quiz, or those of its draft", () => {
      if (Object.hasOwn(TEMPORARY_DRAFT_QUIZ_TAGS, slug)) {
        expect(data.tags).toEqual(TEMPORARY_DRAFT_QUIZ_TAGS[slug]);

        return;
      }

      const entry = QUIZ_CATALOGUE.find((quiz) => quiz.slug === slug);

      expect(entry).toBeDefined();
      expect(data.tags).toEqual(toQuizApiTags(entry ?? { tags: [] }));
    });

    it("supports the same languages in the project and the survey", () => {
      expect(data.project.supportedLanguages).toEqual(
        data.survey.supportedLanguages,
      );
      expect(data.project.defaultLanguage).toBe(data.survey.defaultLanguage);
    });

    it("closes every Polish quotation mark with the Polish one", () => {
      expect(
        toTexts(data).filter(({ text }) => /„[^”]*“/.test(text.pl ?? "")),
      ).toEqual([]);
    });

    it("has every text in every language the quiz supports", () => {
      const languages = data.survey.supportedLanguages;

      expect(
        toTexts(data)
          .filter(({ text }) => languages.some((language) => !text[language]))
          .map(({ where }) => where),
      ).toEqual([]);
    });
  });
});
