import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LALKA_QUIZ } from "@/constants/editor-landing-quizzes";
import { toLandingDraft } from "@/utils/editor-landing/toLandingDraft";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorLandingQuestion } from "./EditorLandingQuestion";

const DRAFT = toLandingDraft(LALKA_QUIZ);

describe("<EditorLandingQuestion />", () => {
  describe("given a question of an example quiz", () => {
    it("shows its card open on the matching, with the orientations each answer supports", () => {
      const { container } = renderWithI18n(
        <EditorLandingQuestion draft={DRAFT} index={0} />,
      );

      expect(
        screen.getByText(
          "Dla miłości warto zaryzykować wszystko, co się zbudowało.",
        ),
      ).toBeInTheDocument();
      expect(container).toHaveTextContent("Dopasowanie");
      expect(container).toHaveTextContent("Stanisław Wokulski");
      expect(container).toHaveTextContent("Julian Ochocki");
    });
  });

  describe("given a question the quiz does not have", () => {
    it("shows nothing", () => {
      const { container } = renderWithI18n(
        <EditorLandingQuestion draft={DRAFT} index={99} />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
