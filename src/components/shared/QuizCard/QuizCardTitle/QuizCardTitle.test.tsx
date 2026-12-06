import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizCardTitle } from "./QuizCardTitle";

describe("<QuizCardTitle />", () => {
  describe("given a name", () => {
    it("is a heading with the name and the id that names the card", () => {
      render(<QuizCardTitle id="title" name="Filozoficzny" layout="tile" />);

      const heading = screen.getByRole("heading", { name: "Filozoficzny" });

      expect(heading).toHaveAttribute("id", "title");
      expect(heading).toHaveClass("text-white", "wrap-break-word");
    });

    it("is in the brand's colour at 20 px on a featured card", () => {
      render(
        <QuizCardTitle id="title" name="Filozoficzny" layout="featured" />,
      );

      expect(screen.getByRole("heading")).toHaveClass(
        "text-gi-primary",
        "text-xl",
      );
    });

    it("is in the brand's colour on a phone row", () => {
      render(<QuizCardTitle id="title" name="Filozoficzny" layout="row" />);

      expect(screen.getByRole("heading")).toHaveClass("text-gi-primary");
    });
  });

  describe("given a logo", () => {
    it("shows the logo, in white on a tile, named by the quiz", () => {
      render(
        <QuizCardTitle
          id="title"
          name="Wyborczy 2023"
          logoUrl="/logo.svg"
          layout="tile"
        />,
      );

      const logo = screen.getByRole("img", { name: "Wyborczy 2023" });

      expect(logo).toHaveAttribute("src", "/logo.svg");
      expect(logo).toHaveClass("brightness-0", "invert");
      expect(
        screen.getByRole("heading", { name: "Wyborczy 2023" }),
      ).toBeInTheDocument();
    });

    it("keeps the logo's own colour on a featured card", () => {
      render(
        <QuizCardTitle
          id="title"
          name="Wyborczy 2023"
          logoUrl="/logo.svg"
          layout="featured"
        />,
      );

      expect(screen.getByRole("img")).toHaveClass("h-7");
      expect(screen.getByRole("img")).not.toHaveClass("invert");
    });

    it("keeps the logo's own colour on a phone row", () => {
      render(
        <QuizCardTitle
          id="title"
          name="Wyborczy 2023"
          logoUrl="/logo.svg"
          layout="row"
        />,
      );

      expect(screen.getByRole("img")).not.toHaveClass("invert");
    });
  });

  describe("when the logo fails to load", () => {
    it("gives way to the name", () => {
      render(
        <QuizCardTitle
          id="title"
          name="Wyborczy 2023"
          logoUrl="/broken.svg"
          layout="tile"
        />,
      );

      fireEvent.error(screen.getByRole("img"));

      expect(screen.queryByRole("img")).not.toBeInTheDocument();
      expect(screen.getByRole("heading")).toHaveTextContent("Wyborczy 2023");
    });
  });
});
