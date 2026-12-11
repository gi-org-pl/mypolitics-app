import { describe, expect, it } from "vitest";

import { TEMPORARY_RESULT_MODULE_LISTS } from "@/services/api/temporary-quiz-data";
import {
  IDENTITY_SLUG,
  PRESIDENTIAL_SLUG,
} from "@/services/api/temporary-quiz-data/result-modules.fixtures";

import { getOwnResultModules } from "./getOwnResultModules";
import { toSingleLanguageModule } from "./toSingleLanguageModule";

// The title each record of a list holds, read in one language.
const getTitles = (surveyId: string, language: string) =>
  getOwnResultModules(surveyId, language).map(
    ({ copies }) => copies.find(({ key }) => key === "title")?.value,
  );

describe("getOwnResultModules()", () => {
  describe("given a survey the app keeps a list for", () => {
    it.each([[IDENTITY_SLUG], [PRESIDENTIAL_SLUG]])(
      "returns every record of the list of %s, in its order, in the language asked for",
      (surveyId) => {
        expect(getOwnResultModules(surveyId, "en")).toEqual(
          TEMPORARY_RESULT_MODULE_LISTS[surveyId].map((record) =>
            toSingleLanguageModule(record, "en"),
          ),
        );
      },
    );

    it("holds the texts of the identity quiz in Polish and in English", () => {
      expect(getTitles(IDENTITY_SLUG, "pl")).toEqual([
        undefined,
        "Ideologie",
        "Tożsamość",
        undefined,
        "Partie",
      ]);
      expect(getTitles(IDENTITY_SLUG, "en")).toEqual([
        undefined,
        "Ideologies",
        "Identity",
        undefined,
        "Parties",
      ]);
    });

    it("holds the label of the link of the presidential quiz in Polish and in English, and no name of the comparison", () => {
      expect(getOwnResultModules(PRESIDENTIAL_SLUG, "pl")[0].copies).toEqual([
        { key: "label.link", value: "Program" },
      ]);
      expect(getOwnResultModules(PRESIDENTIAL_SLUG, "en")[0].copies).toEqual([
        { key: "label.link", value: "Programme" },
      ]);
    });

    it("falls back to Polish for a language the list is not written in", () => {
      expect(getOwnResultModules(IDENTITY_SLUG, "de")).toEqual(
        getOwnResultModules(IDENTITY_SLUG, "pl"),
      );
    });

    it("leaves a setting as it is in every language", () => {
      for (const language of ["pl", "en"]) {
        expect(
          getOwnResultModules(PRESIDENTIAL_SLUG, language)[1].config,
        ).toContainEqual({ key: "visibleRows", value: 13 });
        expect(
          getOwnResultModules(IDENTITY_SLUG, language)[4].config,
        ).toContainEqual({ key: "selection", value: "linked_to_leader" });
      }
    });

    it("leaves the list it keeps as it is", () => {
      const before = structuredClone(TEMPORARY_RESULT_MODULE_LISTS);

      getOwnResultModules(IDENTITY_SLUG, "en");

      expect(TEMPORARY_RESULT_MODULE_LISTS).toEqual(before);
    });
  });

  describe("given any other quiz, or none", () => {
    it.each([
      ["orientacja-seksualna"],
      ["60beb898-a4e4-4160-88c4-07a9931ab499"],
      [""],
      ["MyPolitics"],
      ["constructor"],
      ["toString"],
      ["__proto__"],
      [undefined],
    ])("returns an empty list for %j", (slug) => {
      expect(getOwnResultModules(slug, "pl")).toEqual([]);
    });
  });
});
