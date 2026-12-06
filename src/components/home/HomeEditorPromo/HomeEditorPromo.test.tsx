import { act, fireEvent, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeEditorPromo } from "./HomeEditorPromo";

type Callback = (entries: { isIntersecting: boolean }[]) => void;

// The sightings of the card and of the illustration, reported by the test.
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

const renderPromo = () => {
  const onOpen = vi.fn();

  renderWithI18n(<HomeEditorPromo onOpen={onOpen} />);

  return { onOpen };
};

const getCard = () => screen.getByTestId("home-editor-card");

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
          "Twoje pytania, Twoje wyniki - dla klasy, organizacji albo znajomych. Bez kodu.",
        ),
      ).toBeInTheDocument();
    });

    it("offers the button that opens the editor, its icon hidden", () => {
      renderPromo();

      const button = screen.getByRole("button", { name: "Otwórz edytor" });

      const icon = button.querySelector<HTMLElement>("[aria-hidden='true']");

      expect(icon?.style.maskImage).toMatch(/^url\(".+"\)$/);
      expect(button).toHaveClass("w-full", "lg:w-auto");
    });
  });

  describe("before the block comes near the screen", () => {
    it("draws the empty card at its size and loads no illustration", () => {
      renderPromo();

      expect(getCard()).toBeEmptyDOMElement();
      expect(getCard()).toHaveClass(
        "min-h-86",
        "min-[360px]:min-h-74",
        "sm:min-h-44",
        "md:min-h-48",
      );
    });
  });

  describe("when the block comes near the screen", () => {
    it("loads the illustration into the card", async () => {
      renderPromo();

      comeNear();

      expect(
        await within(getCard()).findByTestId(
          "home-editor-illustration",
          {},
          { timeout: 5000 },
        ),
      ).toHaveAttribute("aria-hidden", "true");
    });
  });

  describe("when the button is pressed", () => {
    it("asks the page to open the editor", () => {
      const { onOpen } = renderPromo();

      fireEvent.click(screen.getByRole("button", { name: "Otwórz edytor" }));

      expect(onOpen).toHaveBeenCalledTimes(1);
    });
  });
});
