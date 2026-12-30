import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import pauseIcon from "@/assets/icons/pause.svg";
import playIcon from "@/assets/icons/play.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";
import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { FooterMotionButton } from "./FooterMotionButton";
import { LoopingPlace } from "./FooterMotionButton.fixtures";

const PLACE_TEST_ID = "footer-motion-place";

const renderAt = (path: string, hasLoop: boolean) =>
  renderWithI18n(
    <MemoryRouter initialEntries={[path]}>
      {hasLoop && <LoopingPlace />}
      <FooterMotionButton />
    </MemoryRouter>,
  );

const renderButton = () => renderAt(PATHS.home, true);

const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

describe("<FooterMotionButton />", () => {
  afterEach(() => vi.unstubAllGlobals());

  describe("given a page where nothing moves by itself", () => {
    it("is left out", () => {
      stubReducedMotion(false);

      const { container } = renderAt(PATHS.terms, false);

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given a page that is known to move but does not yet", () => {
    it.each([PATHS.home, PATHS.quizzes, PATHS.quiz("a-quiz"), PATHS.edu])(
      "holds the place of the button on %s, with nothing to press or to read",
      (path) => {
        renderAt(path, false);

        expect(screen.getByTestId(PLACE_TEST_ID)).toHaveClass("invisible");
        expect(screen.getByTestId(PLACE_TEST_ID)).toHaveAttribute(
          "aria-hidden",
          "true",
        );
        expect(screen.queryByRole("button")).not.toBeInTheDocument();
      },
    );

    it("holds it in the prerender, which cannot count what moves", () => {
      const html = renderToString(
        <I18nProvider i18n={i18n}>
          <MemoryRouter initialEntries={[PATHS.home]}>
            <LoopingPlace />
            <FooterMotionButton />
          </MemoryRouter>
        </I18nProvider>,
      );

      expect(html).toContain(PLACE_TEST_ID);
      expect(html).not.toContain("<button");
    });

    it("gives the place to the button once something moves", () => {
      renderButton();

      expect(screen.queryByTestId(PLACE_TEST_ID)).not.toBeInTheDocument();
      expect(screen.getByRole("button")).toBeInTheDocument();
    });
  });

  describe("given a page where something moves", () => {
    it("stops the movement and starts it again, and keeps each choice", () => {
      stubReducedMotion(false);
      renderButton();

      press("Zatrzymaj ruch");
      expect(window.localStorage.getItem(MOTION_PAUSE_STORAGE_KEY)).toBe(
        "true",
      );

      press("Wznów ruch");
      expect(window.localStorage.getItem(MOTION_PAUSE_STORAGE_KEY)).toBe(
        "false",
      );
      expect(
        screen.getByRole("button", { name: "Zatrzymaj ruch" }),
      ).toBeInTheDocument();
    });

    it("carries the pause sign while things move and the play sign while they do not", () => {
      stubReducedMotion(false);
      renderButton();

      const icon = screen.getByRole("button").firstElementChild as HTMLElement;

      expect(pauseIcon).not.toBe(playIcon);
      expect(icon.style.maskImage).toBe(`url("${pauseIcon}")`);

      press("Zatrzymaj ruch");
      expect(icon.style.maskImage).toBe(`url("${playIcon}")`);
    });

    it("shows keyboard focus as the shared outline", () => {
      renderButton();

      expect(screen.getByRole("button")).toHaveClass(
        ...FOCUS_CLASS_NAME.split(" "),
      );
    });

    it("is underlined under the pointer, as the links beside it", () => {
      renderButton();

      expect(screen.getByRole("button")).toHaveClass(
        "cursor-pointer",
        "hover:underline",
      );
    });
  });

  describe("given a person whose browser asks for less movement", () => {
    it("shows that the movement is off and lets them turn it on", () => {
      stubReducedMotion(true);
      renderButton();

      press("Wznów ruch");

      expect(
        screen.getByRole("button", { name: "Zatrzymaj ruch" }),
      ).toBeInTheDocument();
    });
  });
});
