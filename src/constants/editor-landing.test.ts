import { describe, expect, it } from "vitest";

import {
  EDITOR_LANDING_AUDIENCES,
  EDITOR_LANDING_CREATORS,
  EDITOR_LANDING_GENERAL,
  EDITOR_LANDING_ORGANISATIONS,
  EDITOR_LANDING_TEACHERS,
  EDITOR_LANDING_YOUTH_COUNCILS,
} from "./editor-landing";
import { PATHS } from "./paths";

const PERSONAS = [
  EDITOR_LANDING_GENERAL,
  EDITOR_LANDING_ORGANISATIONS,
  EDITOR_LANDING_CREATORS,
  EDITOR_LANDING_YOUTH_COUNCILS,
  EDITOR_LANDING_TEACHERS,
];

describe("the editor's landing pages", () => {
  it("are at the five addresses of the app, one each", () => {
    expect(PERSONAS.map(({ path }) => path)).toEqual([
      PATHS.editorLanding,
      PATHS.editorLandingOrganisations,
      PATHS.editorLandingCreators,
      PATHS.editorLandingYouthCouncils,
      PATHS.editorLandingTeachers,
    ]);
  });

  describe.each(PERSONAS.map((persona) => [persona.id, persona] as const))(
    "given the page %s",
    (_, persona) => {
      it("has example quizzes, the first one written whole, and questions to answer", () => {
        expect(persona.quizzes.length).toBeGreaterThanOrEqual(4);
        expect(persona.quizzes[0].questions?.length).toBeGreaterThan(0);
        expect(persona.faq.length).toBeGreaterThanOrEqual(4);
      });

      it("has a quiz written whole for the sample report", () => {
        const { quizzes, reportQuiz = quizzes[0].slug } = persona;

        expect(
          quizzes.find(({ slug }) => slug === reportQuiz)?.questions?.length,
        ).toBeGreaterThan(1);
      });
    },
  );

  it("adds the guide for teachers and youth councils, and contact for organisations and youth councils", () => {
    expect(
      PERSONAS.filter(({ hasGuide }) => hasGuide).map(({ id }) => id),
    ).toEqual(["youth-councils", "teachers"]);
    expect(
      PERSONAS.filter(({ contactHeading }) => contactHeading).map(
        ({ id }) => id,
      ),
    ).toEqual(["organisations", "youth-councils"]);
  });

  it("leads from the general page to each of the others", () => {
    expect(
      EDITOR_LANDING_AUDIENCES.map(({ persona }) => persona.path).sort(),
    ).toEqual(
      PERSONAS.slice(1)
        .map(({ path }) => path)
        .sort(),
    );
  });
});
