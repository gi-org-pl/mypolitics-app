import { act, fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";
import { STORY_STEP_MS } from "./HomeEditorExamples/ExampleStory/ExampleStory.constants";
import { HomeEditorPromo } from "./HomeEditorPromo";
import { EXAMPLE_REST_MS } from "./HomeEditorPromo.constants";

type Callback = (entries: { isIntersecting: boolean }[]) => void;

// The sightings of the card and of its panel, reported by the test.
const stubIntersection = () => {
  const callbacks: Callback[] = [];

  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: Callback) {
        callbacks.push(callback);
      }

      observe() {}

      disconnect() {}
    },
  );

  return () =>
    act(() => {
      for (const callback of callbacks) callback([{ isIntersecting: true }]);
    });
};

const renderPromo = () =>
  renderWithI18n(
    <MemoryRouter>
      <HomeEditorPromo to="/create" />
    </MemoryRouter>,
  );

const getCard = () => screen.getByTestId("home-editor-card");
const getPanel = (name: string) => screen.getByRole("tabpanel", { name });
const getChosenTab = () => screen.getByRole("tab", { selected: true });
const findExample = (title: string) =>
  within(getCard()).findByText(title, {}, { timeout: 5000 });

// Longer than the story and the rest of every example together.
const WATCH_MS = 60_000;

// Step by step: what a timer changes sets the next timer.
const wait = async (ms: number) => {
  for (let time = 0; time < ms; time += STORY_STEP_MS) {
    await act(() => vi.advanceTimersByTimeAsync(STORY_STEP_MS));
  }
};

describe("<HomeEditorPromo />", () => {
  let comeNear: () => void;

  beforeEach(() => {
    comeNear = stubIntersection();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("when it is rendered", () => {
    it("is a section named by its heading", () => {
      renderPromo();

      expect(
        screen.getByRole("region", { name: "Zrób własny quiz" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { level: 2, name: "Zrób własny quiz" }),
      ).toBeInTheDocument();
    });

    it("says in one line what the editor is for", () => {
      renderPromo();

      expect(
        screen.getByText(
          /^Zapytaj mieszkańców, klasę albo znajomych i sprawdźcie, kto gdzie stoi\./,
        ),
      ).toBeInTheDocument();
    });

    it("offers the link to the editor's landing page, as a button with its icon hidden", () => {
      renderPromo();

      const button = screen.getByRole("link", {
        name: "Zobacz, jak to działa",
      });

      expect(button).toHaveAttribute("href", "/create");

      const icon = button.querySelector<HTMLElement>("[aria-hidden='true']");

      expect(icon?.style.maskImage).toMatch(/^url\(".+"\)$/);
      expect(button).toHaveClass("w-full", "lg:w-auto");
    });
  });

  describe("before the block comes near the screen", () => {
    it("offers the examples, and draws the empty card at its size", () => {
      renderPromo();

      expect(screen.getAllByRole("tab")).toHaveLength(4);
      expect(getPanel("Gmina")).toBeEmptyDOMElement();
      expect(getCard()).toHaveClass("md:min-h-116");
    });
  });

  describe("when the block comes near the screen", () => {
    it("loads the first example into the card", async () => {
      renderPromo();

      comeNear();

      expect(
        await findExample("Skąd energia dla naszej gminy?"),
      ).toBeInTheDocument();
      expect(getPanel("Gmina")).toBeInTheDocument();
    });
  });

  describe("when an example is chosen", () => {
    it("shows it in the panel its tab names", async () => {
      stubReducedMotion(true);
      renderPromo();
      comeNear();
      await findExample("Skąd energia dla naszej gminy?");

      fireEvent.click(screen.getByRole("tab", { name: "Znajomi" }));

      expect(await findExample("Góry czy plaża?")).toBeInTheDocument();
      expect(getPanel("Znajomi")).toBeInTheDocument();
      expect(getChosenTab()).toHaveAttribute(
        "aria-controls",
        getPanel("Znajomi").id,
      );
    });
  });

  describe("while the visitor only watches", () => {
    beforeEach(() => {
      stubReducedMotion(false);
      vi.useFakeTimers();
      HTMLElement.prototype.animate = vi.fn();
    });

    afterEach(() => {
      vi.useRealTimers();
      Reflect.deleteProperty(HTMLElement.prototype, "animate");
    });

    const watch = async () => {
      renderPromo();
      comeNear();
      await act(() =>
        vi.waitFor(() => screen.getByText("Skąd energia dla naszej gminy?")),
      );
    };

    it("goes on to the next example by itself", async () => {
      await watch();

      await wait(4 * STORY_STEP_MS + EXAMPLE_REST_MS);

      expect(getChosenTab()).toHaveTextContent("Klasa");
      expect(
        within(getPanel("Klasa")).getByText("Kim jesteś w „Lalce”?"),
      ).toBeInTheDocument();
    });

    it.each([
      {
        what: "the focus comes to the tabs",
        touch: () => fireEvent.focus(getChosenTab()),
      },
      {
        what: "the card is touched",
        touch: () => fireEvent.pointerDown(getCard()),
      },
    ])("stays with the example once $what", async ({ touch }) => {
      await watch();

      touch();
      await wait(WATCH_MS);

      expect(getChosenTab()).toHaveTextContent("Gmina");
    });
  });
});
