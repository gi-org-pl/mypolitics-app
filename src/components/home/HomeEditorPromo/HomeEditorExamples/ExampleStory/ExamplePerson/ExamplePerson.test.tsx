import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HOME_EDITOR_EXAMPLES } from "@/constants/home-editor-examples";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ExamplePerson } from "./ExamplePerson";
import type { ExamplePersonProps } from "./ExamplePerson.types";

const { people, orientations } = HOME_EDITOR_EXAMPLES.commune;

const renderPerson = (props: Partial<ExamplePersonProps> = {}) => {
  renderWithI18n(
    <ExamplePerson
      person={people[0]}
      orientation={orientations[0]}
      index={2}
      hasAnswered={false}
      isInPlace={false}
      {...props}
    />,
  );

  return screen.getByTestId("home-editor-person");
};

// The figure in the colours of the orientation, over the grey one.
const getKnownFigure = (person: HTMLElement) =>
  person.firstElementChild?.lastElementChild;

describe("<ExamplePerson />", () => {
  describe("before the person answers", () => {
    it("stands in the crowd, without an orientation", () => {
      const person = renderPerson();

      expect(person).toHaveStyle({
        left: "var(--crowd-left)",
        top: "var(--crowd-top)",
      });
      expect(getKnownFigure(person)).toHaveClass("opacity-0");
    });
  });

  describe("once the person has answered", () => {
    it("shows the orientation", () => {
      expect(
        getKnownFigure(renderPerson({ hasAnswered: true })),
      ).not.toHaveClass("opacity-0");
    });
  });

  describe("once the person is in the result", () => {
    it("stands at their place in it", () => {
      const { style } = renderPerson({ hasAnswered: true, isInPlace: true });

      expect(style.left).toContain(`${people[0].left}`);
      expect(style.top).toContain(`${people[0].top}`);
    });
  });

  it("sets off after the people before it", () => {
    expect(renderPerson().style.transitionDelay).toBe("180ms");
  });

  describe("given no orientation", () => {
    it("still draws the person", () => {
      expect(
        renderPerson({ orientation: undefined, hasAnswered: true }),
      ).toBeInTheDocument();
    });
  });
});
