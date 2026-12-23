import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizAboutAuthors } from "./QuizAboutAuthors";

const AUTHORS = [
  { id: "gi", name: "Fundacja Generacja Innowacja" },
  { id: "test", name: "Autor testowy" },
];

describe("<QuizAboutAuthors />", () => {
  describe("given several authors", () => {
    it("lists every one of them in order", () => {
      renderWithI18n(<QuizAboutAuthors authors={AUTHORS} isBesideText />);

      expect(
        screen.getByRole("list", { name: "Kto stworzył ten quiz" }),
      ).toBeInTheDocument();
      expect(
        screen.getAllByRole("listitem").map((item) => item.textContent),
      ).toEqual(AUTHORS.map(({ name }) => expect.stringContaining(name)));
    });
  });
});
