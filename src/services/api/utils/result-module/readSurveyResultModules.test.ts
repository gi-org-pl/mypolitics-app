import { describe, expect, it } from "vitest";

import { QUIZ_COMPARE_LABELS } from "@/constants/result-modules";
import { TEMPORARY_RESULT_MODULE_LISTS } from "@/services/api/temporary-quiz-data";
import {
  IDENTITY_SLUG,
  LIVE_QUIZ_IDS,
  OWN_RECORD_IDS,
  PRESIDENTIAL_SLUG,
} from "@/services/api/temporary-quiz-data/result-modules.fixtures";
import { addCompareLabel } from "./addCompareLabel";
import { getOwnResultModules } from "./getOwnResultModules";
import { readResultModules } from "./readResultModules";
import { readSurveyResultModules } from "./readSurveyResultModules";

const OTHER_SLUG = "orientacja-seksualna";

const toKnown = (surveyId: string) => ({
  orientationIds: new Set(LIVE_QUIZ_IDS[surveyId].orientationIds),
  axisIds: new Set(LIVE_QUIZ_IDS[surveyId].axisIds),
});

const known = toKnown(IDENTITY_SLUG);

// The first orientation the header of the identity quiz is about.
const [header] = TEMPORARY_RESULT_MODULE_LISTS[IDENTITY_SLUG];
const [identity] = header.orientationIds ?? [];

const apiList = [
  { id: "api-traits", type: "traits", position: 1, orientationIds: [identity] },
  { id: "api-header", type: "header", position: 0, orientationIds: [identity] },
];

describe("readSurveyResultModules()", () => {
  describe("given a survey the app keeps a list for, and no list from the API", () => {
    it.each([
      [IDENTITY_SLUG, 5],
      [PRESIDENTIAL_SLUG, 4],
    ])(
      "holds the app's own list of %s, read with readResultModules, with the quiz's name of the comparison on its header",
      (slug, count) => {
        const modules = readSurveyResultModules(
          undefined,
          { slug, language: "pl" },
          toKnown(slug),
        );

        expect(modules).toHaveLength(count);
        expect(modules).toEqual(
          addCompareLabel(
            readResultModules(getOwnResultModules(slug, "pl"), toKnown(slug)),
            QUIZ_COMPARE_LABELS[slug].pl,
          ),
        );
      },
    );

    it.each([
      ["pl", "Z kandydatem"],
      ["en", "With a candidate"],
      ["de", "Z kandydatem"],
    ])(
      "names the comparison of the presidential quiz in the language asked for, or in Polish: %s",
      (language, label) => {
        const [header] = readSurveyResultModules(
          undefined,
          { slug: PRESIDENTIAL_SLUG, language },
          toKnown(PRESIDENTIAL_SLUG),
        );

        expect(header.copies["label.compare"]).toBe(label);
      },
    );

    it.each([
      ["pl", ["Ideologie", "Tożsamość", "Partie"]],
      ["en", ["Ideologies", "Identity", "Parties"]],
      ["de", ["Ideologie", "Tożsamość", "Partie"]],
    ])(
      "holds its texts in the language asked for, or in Polish: %s",
      (language, titles) => {
        expect(
          readSurveyResultModules(
            undefined,
            { slug: IDENTITY_SLUG, language },
            known,
          ).flatMap(({ copies }) => copies.title ?? []),
        ).toEqual(titles);
      },
    );

    it.each([[null], [[]], [""], ["resultModules"], [7], [{}]])(
      "holds the app's own list when the API's is %j",
      (response) => {
        expect(
          readSurveyResultModules(
            response,
            { slug: IDENTITY_SLUG, language: "pl" },
            known,
          ).map(({ id }) => id),
        ).toEqual([
          OWN_RECORD_IDS.identityHeader,
          OWN_RECORD_IDS.identityIdeologies,
          OWN_RECORD_IDS.identityArchetype,
          OWN_RECORD_IDS.identityCompass,
          OWN_RECORD_IDS.identityParties,
        ]);
      },
    );

    it("holds the app's own list when no record of the API's can be placed", () => {
      expect(
        readSurveyResultModules(
          [null, { id: "radar", type: "radar", position: 0 }, { id: "traits" }],
          { slug: IDENTITY_SLUG, language: "pl" },
          known,
        ),
      ).toHaveLength(5);
    });

    it("keeps only the orientations and axes the quiz has", () => {
      const modules = readSurveyResultModules(
        undefined,
        { slug: IDENTITY_SLUG, language: "pl" },
        { orientationIds: new Set([identity]), axisIds: new Set() },
      );

      expect(modules).toHaveLength(5);
      // The header, the axes, the identity card, the map and the parties.
      expect(modules.map(({ orientationIds }) => orientationIds)).toEqual([
        [identity],
        [],
        [identity],
        [],
        [],
      ]);
      expect(modules.flatMap(({ axisIds }) => axisIds)).toEqual([]);
    });
  });

  describe("given a survey the app keeps a list for, and a list from the API", () => {
    it("holds the API's list, and nothing of the app's own but the name of the comparison on its header", () => {
      const modules = readSurveyResultModules(
        apiList,
        { slug: IDENTITY_SLUG, language: "pl" },
        known,
      );

      expect(modules).toEqual(
        addCompareLabel(readResultModules(apiList, known), "Z tożsamością"),
      );
      expect(modules.map(({ id }) => id)).toEqual(["api-header", "api-traits"]);
    });

    it("holds the API's list as soon as one of its records can be placed", () => {
      expect(
        readSurveyResultModules(
          [null, { id: "radar", type: "radar", position: 0 }, apiList[0]],
          { slug: IDENTITY_SLUG, language: "pl" },
          known,
        ).map(({ id }) => id),
      ).toEqual(["api-traits"]);
    });
  });

  describe("given any other survey", () => {
    it("holds the API's list", () => {
      expect(
        readSurveyResultModules(
          apiList,
          { slug: OTHER_SLUG, language: "pl" },
          known,
        ),
      ).toEqual(readResultModules(apiList, known));
    });

    it.each([[undefined], [null], [[]], [{}]])(
      "holds an empty list when the API's is %j",
      (response) => {
        expect(
          readSurveyResultModules(
            response,
            { slug: OTHER_SLUG, language: "pl" },
            known,
          ),
        ).toEqual([]);
      },
    );
  });
});
