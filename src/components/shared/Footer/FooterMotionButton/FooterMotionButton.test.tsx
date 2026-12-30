import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, fireEvent, screen } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import pauseIcon from "@/assets/icons/pause.svg";
import playIcon from "@/assets/icons/play.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FOOTER_ITEM_CLASS_NAME } from "@/constants/layout";
import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { FooterMotionButton } from "./FooterMotionButton";

const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const getIcon = () =>
  screen.getByRole("button").querySelector<HTMLElement>("[aria-hidden]");

describe("<FooterMotionButton />", () => {
  afterEach(() => vi.unstubAllGlobals());

  describe("given a page where nothing moves by itself", () => {
    it("stops the movement of the site and starts it again, and keeps each choice", () => {
      stubReducedMotion(false);
      renderWithI18n(<FooterMotionButton />);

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

    it("carries the pause sign while things may move and the play sign while they may not", () => {
      stubReducedMotion(false);
      renderWithI18n(<FooterMotionButton />);

      expect(pauseIcon).not.toBe(playIcon);
      expect(getIcon()?.style.maskImage).toBe(`url("${pauseIcon}")`);

      press("Zatrzymaj ruch");
      expect(getIcon()?.style.maskImage).toBe(`url("${playIcon}")`);
    });

    it("keeps the keyboard focus when it is pressed", () => {
      stubReducedMotion(false);
      renderWithI18n(<FooterMotionButton />);

      const button = screen.getByRole("button");

      button.focus();
      press("Zatrzymaj ruch");

      expect(button).toHaveFocus();
      expect(button).toHaveAccessibleName("Wznów ruch");
    });

    it("looks like the other items of the footer, with the shared focus outline", () => {
      renderWithI18n(<FooterMotionButton />);

      expect(screen.getByRole("button")).toHaveClass(
        "cursor-pointer",
        ...FOOTER_ITEM_CLASS_NAME.split(" "),
        ...FOCUS_CLASS_NAME.split(" "),
      );
    });
  });

  describe("given a person whose browser asks for less movement", () => {
    it("shows that the movement is off and lets them turn it on", () => {
      stubReducedMotion(true);
      renderWithI18n(<FooterMotionButton />);

      press("Wznów ruch");

      expect(
        screen.getByRole("button", { name: "Zatrzymaj ruch" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a prerendered page, which does not know the state of movement", () => {
    const page = (
      <I18nProvider i18n={i18n}>
        <FooterMotionButton />
      </I18nProvider>
    );

    it("carries both labels and leaves the choice to the stylesheet", () => {
      const container = document.createElement("div");

      container.innerHTML = renderToString(page);

      const labels = Array.from(
        container.querySelectorAll("button > span"),
        (label) => [label.textContent, label.className.split(" ").at(-1)],
      );

      expect(labels).toEqual([
        ["Zatrzymaj ruch", "motion-reduce:hidden"],
        ["Wznów ruch", "motion-safe:hidden"],
      ]);
    });

    it.each([
      { isReduced: false, label: "Zatrzymaj ruch" },
      { isReduced: true, label: "Wznów ruch" },
    ])(
      "keeps only the label of the browser once the app takes over (reduced: $isReduced)",
      async ({ isReduced, label }) => {
        stubReducedMotion(isReduced);

        const container = document.createElement("div");
        const onRecoverableError = vi.fn();

        container.innerHTML = renderToString(page);
        const root = await act(async () =>
          hydrateRoot(container, page, { onRecoverableError }),
        );

        expect(container.querySelector("button")).toHaveTextContent(label);
        expect(container.querySelectorAll("button > span")).toHaveLength(1);
        expect(onRecoverableError).not.toHaveBeenCalled();

        await act(async () => root.unmount());
      },
    );
  });
});
