import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { QuizCatalogueFact } from "@/types/quiz-catalogue";
import { QuizCardFacts } from "./QuizCardFacts";

const FACTS: QuizCatalogueFact[] = [
  {
    key: "questions",
    icon: "/q.svg",
    label: "102",
    accessibleLabel: "102 pytania",
  },
  {
    key: "time",
    icon: "/c.svg",
    label: "15 min",
    accessibleLabel: "ok. 15 min",
  },
];

describe("<QuizCardFacts />", () => {
  describe("on a tile", () => {
    it("lists the facts as chips pinned to the bottom of the text", () => {
      render(<QuizCardFacts id="facts" facts={FACTS} layout="tile" />);

      const list = screen.getByRole("list");

      expect(list).toHaveAttribute("id", "facts");
      expect(list).toHaveClass("mt-auto");
      expect(screen.getAllByRole("listitem")[0]).toHaveClass("rounded-full");
      expect(screen.getByText("102 pytania")).toHaveClass("sr-only");
    });
  });

  describe("on a featured card", () => {
    it("lists the facts as chips in the brand's colour, pinned to the bottom", () => {
      render(<QuizCardFacts id="facts" facts={FACTS} layout="featured" />);

      expect(screen.getByRole("list")).toHaveClass(
        "mt-auto",
        "gap-1.5",
        "md:gap-2",
      );
      expect(screen.getAllByRole("listitem")[0]).toHaveClass(
        "rounded-full",
        "text-gi-primary",
      );
    });
  });

  describe("on a phone row", () => {
    it("lists the facts as small icons and numbers", () => {
      render(<QuizCardFacts id="facts" facts={FACTS} layout="row" />);

      expect(screen.getAllByRole("listitem")).toHaveLength(2);
      expect(screen.getAllByRole("listitem")[0]).not.toHaveClass(
        "rounded-full",
      );
      expect(screen.getByText("ok. 15 min")).toHaveClass("sr-only");
    });
  });

  describe("given no facts", () => {
    it("renders nothing", () => {
      const { container } = render(
        <QuizCardFacts id="facts" facts={[]} layout="tile" />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
