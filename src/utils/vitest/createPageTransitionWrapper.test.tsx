import { render, screen } from "@testing-library/react";
import { use } from "react";
import { UNSAFE_ViewTransitionContext } from "react-router";
import { describe, expect, it } from "vitest";

import { createPageTransitionWrapper } from "./createPageTransitionWrapper";

const Probe = () => {
  const transition = use(UNSAFE_ViewTransitionContext);

  return (
    <p>
      {transition.isTransitioning
        ? `${transition.currentLocation.pathname} -> ${transition.nextLocation.pathname}`
        : "still"}
    </p>
  );
};

describe("createPageTransitionWrapper()", () => {
  describe("given two addresses", () => {
    it("puts its children in the middle of a transition between them", () => {
      render(<Probe />, {
        wrapper: createPageTransitionWrapper("/", "/quizzes/mypolitics"),
      });

      expect(screen.getByText("/ -> /quizzes/mypolitics")).toBeInTheDocument();
    });
  });
});
