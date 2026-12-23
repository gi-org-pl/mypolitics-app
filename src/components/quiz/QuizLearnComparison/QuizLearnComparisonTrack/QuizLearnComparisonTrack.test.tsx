import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { QuizLearnComparisonTrack } from "./QuizLearnComparisonTrack";

const PEOPLE = ["a", "b", "c"].map((id) => createOrientation(id, id));

describe("<QuizLearnComparisonTrack />", () => {
  describe("given a person with a drawn avatar", () => {
    it("draws it in place of the image", () => {
      const person = createOrientation("a", "a", {
        imageUrl: "/a.svg",
        avatar: { kind: "emoji", emoji: "🗽" },
      });

      render(<QuizLearnComparisonTrack people={[person]} positions={[6]} />);

      expect(screen.getByTestId("avatar-renderer")).toHaveTextContent("🗽");
    });
  });

  describe("given three people and where they stand", () => {
    it("puts each of them at its place on the axis, the first on top", () => {
      const { container } = render(
        <QuizLearnComparisonTrack people={PEOPLE} positions={[6, 94, 70]} />,
      );
      const markers = Array.from(container.querySelectorAll("[data-position]"));

      expect(
        markers.map((marker) => marker.getAttribute("data-position")),
      ).toEqual(["6", "94", "70"]);
      expect(markers[0]).toHaveStyle({ "--marker-left": "6%" });
      expect(markers[0]).toHaveClass("z-10");
      expect(markers[1]).not.toHaveClass("z-10");
    });
  });
});
