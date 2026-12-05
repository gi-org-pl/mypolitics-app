import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

import { DEBUG_ON, DEBUG_STORAGE_KEY } from "@/constants/debug";

import { DebugMode } from "./DebugMode";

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

      expect(await screen.findByRole("status")).toHaveTextContent("Debug");
    });
  });

  describe("given the mode remembered by the tab", () => {
    it("shows the badge on an address without the parameter", async () => {
      sessionStorage.setItem(DEBUG_STORAGE_KEY, DEBUG_ON);

      renderAt("/results/abc");

      expect(await screen.findByRole("status")).toBeInTheDocument();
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

      const button = await screen.findByRole("button", {
        name: "Wyłącz tryb debugowania",
      });

      act(() => fireEvent.click(button));

      expect(screen.queryByRole("status")).not.toBeInTheDocument();
      expect(sessionStorage.getItem(DEBUG_STORAGE_KEY)).toBeNull();
    });
  });
});
