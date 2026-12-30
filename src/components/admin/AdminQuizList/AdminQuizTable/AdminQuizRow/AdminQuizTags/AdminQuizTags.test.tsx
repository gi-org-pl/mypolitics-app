import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizTags } from "./AdminQuizTags";

describe("<AdminQuizTags />", () => {
  describe("given up to two topics", () => {
    it("names them", () => {
      renderWithI18n(
        <AdminQuizTags topics={["history", "world"]} specialTags={[]} />,
      );

      expect(screen.getByText("Historia, Świat")).toBeInTheDocument();
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("given more topics", () => {
    it("names two, counts the others and still names them all", () => {
      renderWithI18n(
        <AdminQuizTags
          topics={["history", "world", "politics", "elections"]}
          specialTags={[]}
        />,
      );

      expect(screen.getByText("+2")).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText(", Polityka, Wybory")).toHaveClass("sr-only");
      expect(
        screen.getByTitle("Historia, Świat, Polityka, Wybory"),
      ).toBeInTheDocument();
    });
  });

  describe("given special tags", () => {
    it("shows them as marks", () => {
      renderWithI18n(<AdminQuizTags topics={[]} specialTags={["featured"]} />);

      expect(
        screen.getByRole("button", { name: "Oznaczenia: Wyróżnione" }),
      ).toBeInTheDocument();
    });
  });

  describe("given no tags", () => {
    it("is not there", () => {
      const { container } = renderWithI18n(
        <AdminQuizTags topics={[]} specialTags={[]} />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
