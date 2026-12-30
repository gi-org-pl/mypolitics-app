import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorLandingFaq } from "./EditorLandingFaq";

const ITEMS = [
  {
    question: createMessage("Ile to kosztuje?"),
    answer: createMessage("Nic."),
  },
  {
    question: createMessage("Kto sprawdza quiz?"),
    answer: createMessage("Nasz zespół."),
  },
];

const getItem = (question: string) =>
  screen.getByText(question).closest("details");

describe("<EditorLandingFaq />", () => {
  describe("given questions and answers", () => {
    it("is a section named by its heading, one item a question", () => {
      renderWithI18n(<EditorLandingFaq items={ITEMS} />);

      expect(
        screen.getByRole("region", { name: "Pytania i odpowiedzi" }),
      ).toBeInTheDocument();
      expect(screen.getAllByRole("listitem")).toHaveLength(2);
    });

    it("has the first answer open and the others closed", () => {
      renderWithI18n(<EditorLandingFaq items={ITEMS} />);

      expect(getItem("Ile to kosztuje?")).toHaveAttribute("open");
      expect(getItem("Kto sprawdza quiz?")).not.toHaveAttribute("open");
    });
  });

  describe("while a question is pointed at", () => {
    it("tints the whole row, which is what can be pressed", () => {
      renderWithI18n(<EditorLandingFaq items={ITEMS} />);

      expect(screen.getByText("Kto sprawdza quiz?").parentElement).toHaveClass(
        "hover:bg-gi-ash",
      );
    });
  });

  describe("when a closed question is pressed", () => {
    it("opens its answer", () => {
      renderWithI18n(<EditorLandingFaq items={ITEMS} />);

      fireEvent.click(screen.getByText("Kto sprawdza quiz?"));

      expect(getItem("Kto sprawdza quiz?")).toHaveAttribute("open");
      expect(screen.getByText("Nasz zespół.")).toBeInTheDocument();
    });
  });
});
