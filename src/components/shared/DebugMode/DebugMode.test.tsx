import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

import { DEFAULT_LANGUAGE } from "@/constants/common";
import { DEBUG_ON, DEBUG_STORAGE_KEY } from "@/constants/debug";

import { DebugMode } from "./DebugMode";

// The badge is a chunk of its own; its first load in a test can take a while.
const LAZY_LOAD_MS = 10_000;

const renderAt = (entry: string) =>
  render(
    <I18nProvider i18n={i18n}>
      <MemoryRouter initialEntries={[entry]}>
        <DebugMode />
      </MemoryRouter>
    </I18nProvider>,
  );

describe("<DebugMode />", () => {
  afterEach(() => sessionStorage.clear());

  describe("given the parameter in the address", () => {
    it("shows the badge", async () => {
      renderAt("/?debug");

      expect(
        await screen.findByRole("status", {}, { timeout: LAZY_LOAD_MS }),
      ).toHaveTextContent("Debug");
    });
  });

  describe("given the app in English", () => {
    afterEach(() => i18n.activate(DEFAULT_LANGUAGE));

    it("loads the badge's texts with it, from the debug catalogue", async () => {
      i18n.activate("en");
      renderAt("/?debug");

      expect(
        await screen.findByRole(
          "button",
          { name: "Turn debug mode off" },
          { timeout: LAZY_LOAD_MS },
        ),
      ).toBeInTheDocument();
    });
  });

  describe("given the mode remembered by the tab", () => {
    it("shows the badge on an address without the parameter", async () => {
      sessionStorage.setItem(DEBUG_STORAGE_KEY, DEBUG_ON);

      renderAt("/results/abc");

      expect(
        await screen.findByRole("status", {}, { timeout: LAZY_LOAD_MS }),
      ).toBeInTheDocument();
    });
  });

  describe("given the mode off", () => {
    it("renders nothing", () => {
      const { container } = renderAt("/");

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("when the badge's button is pressed", () => {
    it("turns the mode off and the badge goes", async () => {
      renderAt("/?debug=1");

      const button = await screen.findByRole(
        "button",
        { name: "Wyłącz tryb debugowania" },
        { timeout: LAZY_LOAD_MS },
      );

      act(() => fireEvent.click(button));

      expect(screen.queryByRole("status")).not.toBeInTheDocument();
      expect(sessionStorage.getItem(DEBUG_STORAGE_KEY)).toBeNull();
    });
  });
});
