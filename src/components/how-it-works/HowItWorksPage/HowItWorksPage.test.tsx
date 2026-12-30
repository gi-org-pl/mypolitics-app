import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { HowItWorksPage } from "./HowItWorksPage";

const renderPage = () =>
  renderWithI18n(
    <MemoryRouter>
      <HowItWorksPage />
    </MemoryRouter>,
  );

const getScene = (name: string) => within(screen.getByRole("region", { name }));

const getMatch = () =>
  getScene("Najwyższy procent to Twój wynik").getByRole("heading", { level: 3 })
    .textContent;

// Answers the question the quiz asks, and waits for the next one.
const answer = async (name: string) => {
  const scene = getScene("Odpowiedź daje punkty");
  const getAsked = () => scene.queryByRole("group")?.getAttribute("aria-label");
  const asked = getAsked();

  fireEvent.click(scene.getByRole("button", { name }));
  await waitFor(() => expect(getAsked()).not.toBe(asked));
};

describe("<HowItWorksPage />", () => {
  // The scenes show their last picture at once.
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => vi.unstubAllGlobals());

  describe("when opened", () => {
    it("says what an orientation and a weight are, then goes from the answers to the result", () => {
      renderPage();

      expect(
        screen
          .getAllByRole("heading", { level: 2 })
          .map(({ textContent }) => textContent),
      ).toEqual([
        "Orientacja to możliwy wynik quizu",
        "Tematy mają swoją wagę",
        "Odpowiedź daje punkty",
        "Z punktów wyliczamy procenty",
        "Dwie orientacje tworzą oś",
        "Dwie osie tworzą kompas",
        "Najwyższy procent to Twój wynik",
        "Ważny temat waży więcej",
        "Liczą się tylko Twoje odpowiedzi",
        "Dla dociekliwych",
      ]);
    });

    it("draws the scenes from the sample answers, and says so", () => {
      renderPage();

      expect(screen.getAllByText("Przykładowe odpowiedzi")).toHaveLength(5);
      expect(getMatch()).toBe("Taterniczka");
    });
  });

  describe("when a question in the compass scene is answered again", () => {
    it("changes the sample result, not the reader's quiz", () => {
      renderPage();
      const trail = within(
        getScene("Dwie osie tworzą kompas").getByRole("group", {
          name: "Wolę szlak niż plażę.",
        }),
      );

      fireEvent.click(
        trail.getByRole("button", { name: "Zdecydowanie przeciw" }),
      );

      expect(
        trail.getByRole("button", { name: "Zdecydowanie przeciw" }),
      ).toHaveAttribute("aria-pressed", "true");
      expect(screen.getAllByText("Przykładowe odpowiedzi")).toHaveLength(5);
      expect(
        getScene("Odpowiedź daje punkty").getAllByText("Punkty: 0 z 6"),
      ).toHaveLength(2);
    });
  });

  describe("when the reader answers the quiz", () => {
    it("draws every scene from the reader's answers, until a restart", async () => {
      renderPage();

      await answer("Zdecydowanie przeciw");
      expect(screen.getAllByText("Twoje odpowiedzi")).toHaveLength(5);

      await answer("Zdecydowanie przeciw");
      await answer("Zdecydowanie za");
      await answer("Zdecydowanie za");
      await answer("Pomiń");

      expect(getMatch()).toBe("Plażowicz");

      fireEvent.click(screen.getByRole("button", { name: "Od nowa" }));

      expect(getMatch()).toBe("Taterniczka");
      expect(screen.getAllByText("Przykładowe odpowiedzi")).toHaveLength(5);
    });
  });
});
