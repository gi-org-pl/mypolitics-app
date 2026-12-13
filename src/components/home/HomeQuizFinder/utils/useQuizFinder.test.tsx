import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter, useLocation } from "react-router";
import { describe, expect, it } from "vitest";

import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import { QUIZ_FINDER_QUESTIONS } from "@/constants/quiz-finder";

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
      const { result } = render("/?temat=history");

      act(() => result.current.answer("history"));
      act(() => result.current.answer("party"));
      act(() => result.current.answer("short"));

      expect(result.current.location.search).toBe(
        "?temat=history&znajdz=history.party.short",
      );
      expect(result.current.question).toBeUndefined();
      expect(result.current.found?.[0]?.slug).toBe("polskie-lata-90");
      expect(result.current.hasActed).toBe(true);
    });
  });

  describe("given an address with every answer", () => {
    it("opens at the quizzes found", () => {
      const { result } = render("/?znajdz=world.any.any");

      expect(result.current.answers).toEqual(["world", "any", "any"]);
      expect(result.current.found?.[0]?.slug).toBe("polityka-usa");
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
        <MemoryRouter initialEntries={["/?znajdz=world.any.any"]}>
          <Probe />
        </MemoryRouter>,
      );

      expect(html).toEqual(["topic"]);
    });
  });

  describe("when the person goes back a question and answers it again", () => {
    it("keeps the later answers and goes on to the first question not answered", () => {
      const { result } = render("/?znajdz=history.party");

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
      const { result } = render("/?znajdz=history.party.short");

      act(() => result.current.edit(0));

      expect(result.current.question?.id).toBe("topic");

      act(() => result.current.answer("entertainment"));

      expect(result.current.found).toBeDefined();
      expect(result.current.location.search).toBe(
        "?znajdz=entertainment.party.short",
      );
    });
  });

  describe("when the person starts over", () => {
    it("forgets the answers, in the address too, and asks the first question", () => {
      const { result } = render("/?znajdz=history.party.short&ref=mail");

      act(() => result.current.restart());

      expect(result.current.answers).toEqual([]);
      expect(result.current.index).toBe(0);
      expect(result.current.location.search).toBe("?ref=mail");
    });
  });
});
