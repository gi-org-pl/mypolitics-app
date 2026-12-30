import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter, useLocation, useNavigate } from "react-router";
import { describe, expect, it } from "vitest";
import { QUIZ_FINDER_QUESTIONS } from "@/constants/quiz-finder";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { useQuizFinder } from "./useQuizFinder";

const wrapper =
  (address: string) =>
  ({ children }: { children: ReactNode }) => (
    <MemoryRouter initialEntries={[address]}>{children}</MemoryRouter>
  );

const render = (address = "/") =>
  renderHook(
    () => ({
      ...useQuizFinder(QUIZ_CATALOGUE, QUIZ_FINDER_QUESTIONS),
      location: useLocation(),
      navigate: useNavigate(),
    }),
    { wrapper: wrapper(address) },
  );

describe("useQuizFinder()", () => {
  describe("given an address without answers", () => {
    it("asks the first question and has found nothing yet", () => {
      const { result } = render();

      expect(result.current.index).toBe(0);
      expect(result.current.question?.id).toBe("topic");
      expect(result.current.found).toBeUndefined();
      expect(result.current.hasActed).toBe(false);
    });
  });

  describe("when every question is answered", () => {
    it("writes the answers to the address, keeps other parameters and lists the quizzes found", () => {
      const { result } = render("/?ref=mail");

      act(() => result.current.answer("history"));
      act(() => result.current.answer("party"));
      act(() => result.current.answer("short"));

      expect(result.current.location.search).toBe(
        "?ref=mail&finder=history.party.short",
      );
      expect(result.current.question).toBeUndefined();
      expect(result.current.found?.[0]?.slug).toBe("test-polityczny-lat-90");
      expect(result.current.hasActed).toBe(true);
    });
  });

  describe("given an address with every answer", () => {
    it("opens at the quizzes found", () => {
      const { result } = render("/?finder=world.any.any");

      expect(result.current.answers).toEqual(["world", "any", "any"]);
      expect(result.current.found?.[0]?.slug).toBe("polityka-usa-2022");
      expect(result.current.hasActed).toBe(false);
    });

    it("prerenders the first question, as the HTML cannot know the address", () => {
      const html: string[] = [];
      const Probe = () => {
        const finder = useQuizFinder(QUIZ_CATALOGUE, QUIZ_FINDER_QUESTIONS);

        html.push(finder.question?.id ?? "found");

        return null;
      };

      renderToString(
        <MemoryRouter initialEntries={["/?finder=world.any.any"]}>
          <Probe />
        </MemoryRouter>,
      );

      expect(html).toEqual(["topic"]);
    });
  });

  describe("when the person goes back a question and answers it again", () => {
    it("keeps the later answers and goes on to the first question not answered", () => {
      const { result } = render("/?finder=history.party");

      act(() => result.current.back());

      expect(result.current.index).toBe(1);
      expect(result.current.answers[1]).toBe("party");

      act(() => result.current.answer("ideology"));

      expect(result.current.index).toBe(2);
      expect(result.current.answers).toEqual(["history", "ideology"]);
    });

    it("stays at the first question when there is none before it", () => {
      const { result } = render();

      act(() => result.current.back());

      expect(result.current.index).toBe(0);
    });
  });

  describe("when an answer of the summary is opened and changed", () => {
    it("goes straight back to the quizzes found", () => {
      const { result } = render("/?finder=history.party.short");

      act(() => result.current.edit(0));

      expect(result.current.question?.id).toBe("topic");

      act(() => result.current.answer("entertainment"));

      expect(result.current.found).toBeDefined();
      expect(result.current.location.search).toBe(
        "?finder=entertainment.party.short",
      );
    });
  });

  describe("when the person follows a link to the page without answers", () => {
    it("forgets the answers and asks the first question, as a page just opened", () => {
      const { result } = render("/");

      act(() => result.current.answer("history"));
      act(() => result.current.answer("party"));
      act(() => result.current.answer("short"));
      act(() => void result.current.navigate("/"));

      expect(result.current.answers).toEqual([]);
      expect(result.current.question?.id).toBe("topic");
      expect(result.current.found).toBeUndefined();
      expect(result.current.hasActed).toBe(false);
    });

    it("closes a question opened again", () => {
      const { result } = render("/?finder=history.party.short");

      act(() => result.current.edit(2));
      act(() => void result.current.navigate("/"));

      expect(result.current.index).toBe(0);
      expect(result.current.question?.id).toBe("topic");
    });

    it("shows the answers again after back, and none after forward", () => {
      const { result } = render("/");

      act(() => result.current.answer("history"));
      act(() => result.current.answer("party"));
      act(() => result.current.answer("short"));
      act(() => void result.current.navigate("/"));
      act(() => void result.current.navigate(-1));

      expect(result.current.answers).toEqual(["history", "party", "short"]);
      expect(result.current.found?.[0]?.slug).toBe("test-polityczny-lat-90");

      act(() => void result.current.navigate(1));

      expect(result.current.answers).toEqual([]);
      expect(result.current.index).toBe(0);
    });
  });

  describe("when the person follows a link with other answers", () => {
    it("shows the answers of the link", () => {
      const { result } = render("/");

      act(() => result.current.answer("history"));
      act(() => void result.current.navigate("/?finder=world.any.any"));

      expect(result.current.answers).toEqual(["world", "any", "any"]);
      expect(result.current.found).toBeDefined();
    });
  });

  describe("when another parameter of the address changes", () => {
    it("keeps the answers and the question opened again", () => {
      const { result } = render("/?finder=history.party.short");

      act(() => result.current.edit(1));
      act(
        () =>
          void result.current.navigate("/?finder=history.party.short&q=quiz"),
      );

      expect(result.current.answers).toEqual(["history", "party", "short"]);
      expect(result.current.index).toBe(1);
      expect(result.current.hasActed).toBe(true);
    });
  });

  describe("when the person starts over", () => {
    it("forgets the answers, in the address too, and asks the first question", () => {
      const { result } = render("/?finder=history.party.short&ref=mail");

      act(() => result.current.restart());

      expect(result.current.answers).toEqual([]);
      expect(result.current.index).toBe(0);
      expect(result.current.location.search).toBe("?ref=mail");
    });
  });
});
