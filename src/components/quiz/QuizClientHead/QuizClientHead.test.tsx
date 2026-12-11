import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { QuizClientHead } from "./QuizClientHead";

const robots = () =>
  [...document.head.querySelectorAll('meta[name="robots"]')].map((tag) =>
    tag.getAttribute("content"),
  );

const canonical = () =>
  [...document.head.querySelectorAll('link[rel="canonical"]')].map((tag) =>
    tag.getAttribute("href"),
  );

describe("<QuizClientHead />", () => {
  afterEach(() => {
    cleanup();
    document.title = "";
  });

  describe("given a quiz with its address", () => {
    it("titles the document, lets it be indexed and gives its canonical address", () => {
      render(<QuizClientHead title="Woda w mieście" path="/quizzes/woda" />);

      expect(document.title).toBe("Woda w mieście | myPolitics");
      expect(robots()).toEqual(["index, follow"]);
      expect(canonical()).toEqual(["https://mypolitics.pl/quizzes/woda"]);
    });
  });

  describe("given a page not to be indexed", () => {
    it("says so, with no canonical address", () => {
      render(<QuizClientHead title="Nie znaleziono strony" noIndex />);

      expect(robots()).toEqual(["noindex"]);
      expect(canonical()).toEqual([]);
    });
  });

  describe("when the page is left", () => {
    it("takes its tags and title away", () => {
      document.title = "myPolitics";

      const { unmount } = render(
        <QuizClientHead title="Woda" path="/quizzes/woda" />,
      );

      unmount();

      expect(document.title).toBe("myPolitics");
      expect(robots()).toEqual([]);
      expect(canonical()).toEqual([]);
    });
  });
});
