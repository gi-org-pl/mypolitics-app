import { fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ORIENTATION_PALETTE } from "@/constants/color";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CompassSettings } from "./CompassSettings";
import {
  createCompassDraft,
  findCompassModule,
  toCompassAxes,
} from "./CompassSettings.fixtures";

const mocks = vi.hoisted(() => ({ offerEveryAxis: false }));

vi.mock("./utils/getCompassAxisChoices", async (importActual) => {
  const actual =
    await importActual<typeof import("./utils/getCompassAxisChoices")>();

  return {
    getCompassAxisChoices: (
      ...args: Parameters<typeof actual.getCompassAxisChoices>
    ) =>
      mocks.offerEveryAxis
        ? [...args[0]]
        : actual.getCompassAxisChoices(...args),
  };
});

const draft = createCompassDraft();
const MODULE = findCompassModule(draft);
const AXES = toCompassAxes(draft);

const stubPhone = (matches: boolean) => {
  window.matchMedia = vi.fn(() => ({
    matches,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })) as never;
};

const renderSettings = (
  props: Partial<Parameters<typeof CompassSettings>[0]> = {},
) => {
  const handlers = {
    onValueChange: vi.fn(),
    onValueRemove: vi.fn(),
    onAxesChange: vi.fn(),
  };

  renderWithI18n(
    <CompassSettings
      module={MODULE}
      lang="pl"
      axes={AXES}
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

const select = (name: RegExp) => screen.getByRole("button", { name });
const open = (name: RegExp) =>
  fireEvent.keyDown(select(name), { key: "Enter" });
const optionsOf = () =>
  screen.getAllByRole("menuitemradio").map(({ textContent }) => textContent);
const type = (name: string, value: string) =>
  fireEvent.change(screen.getByRole("textbox", { name }), {
    target: { value },
  });
const openNames = () =>
  fireEvent.click(screen.getByRole("button", { name: "Nazwy na mapie" }));

describe("<CompassSettings />", () => {
  const { matchMedia } = window;

  afterEach(() => {
    window.matchMedia = matchMedia;
    mocks.offerEveryAxis = false;
  });

  describe("given a compass with X and Y chosen", () => {
    it("shows the chosen axes in two selects", () => {
      renderSettings();

      expect(select(/Oś X \(kompas X\)/)).toHaveTextContent("Budżet");
      expect(select(/Oś Y \(kompas Y\)/)).toHaveTextContent("Transport");
    });

    it("offers only the compass axes of the kind to X", () => {
      renderSettings();

      open(/Oś X \(kompas X\)/);

      expect(optionsOf()).toEqual(["Budżet"]);
    });

    it("offers only the compass axes of the kind to Y", () => {
      renderSettings();

      open(/Oś Y \(kompas Y\)/);

      expect(optionsOf()).toEqual(["Transport"]);
    });

    it("shows no hint", () => {
      renderSettings();

      expect(screen.queryByText(/Quiz nie ma jeszcze osi/)).toBeNull();
    });
  });

  describe("given a quiz with several axes of each kind", () => {
    const axes = [
      { id: "x1", name: "Budżet", kind: "compass_x" },
      { id: "x2", name: "Podatki", kind: "compass_x" },
      { id: "y1", name: "Transport", kind: "compass_y" },
      { id: "y2", name: "Zieleń", kind: "compass_y" },
      { id: "r", name: "Zwykła", kind: "regular" },
    ];
    const module = { ...MODULE, axisIds: ["x1", "y1"] };

    it("offers each select its kind only", () => {
      renderSettings({ module, axes });

      open(/Oś X \(kompas X\)/);
      expect(optionsOf()).toEqual(["Budżet", "Podatki"]);
    });

    it("hands the whole new list on when X is picked", () => {
      const { onAxesChange } = renderSettings({ module, axes });

      open(/Oś X \(kompas X\)/);
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Podatki" }));

      expect(onAxesChange).toHaveBeenCalledWith(["x2", "y1"]);
    });

    it("hands the whole new list on when Y is picked", () => {
      const { onAxesChange } = renderSettings({ module, axes });

      open(/Oś Y \(kompas Y\)/);
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Zieleń" }));

      expect(onAxesChange).toHaveBeenCalledWith(["x1", "y2"]);
    });
  });

  describe("given an axis listed as X that the Y list would offer too", () => {
    const axes = [
      { id: "a", name: "Wspólna", kind: "compass_x" },
      { id: "b", name: "Druga", kind: "compass_y" },
    ];

    it("does not offer it as Y", () => {
      renderSettings({ module: { ...MODULE, axisIds: ["a"] }, axes });

      open(/Oś Y \(kompas Y\)/);

      expect(optionsOf()).toEqual(["Druga"]);
    });

    it("The same axis cannot be both X and Y", () => {
      mocks.offerEveryAxis = true;
      const { onAxesChange } = renderSettings({
        module: { ...MODULE, axisIds: ["a"] },
        axes,
      });

      open(/Oś Y \(kompas Y\)/);
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Wspólna" }));

      expect(onAxesChange).not.toHaveBeenCalled();
    });
  });

  describe("given a quiz without compass axes", () => {
    it("says which axis is missing and offers nothing", () => {
      renderSettings({
        module: { ...MODULE, axisIds: [] },
        axes: [{ id: "r", name: "Zwykła", kind: "regular" }],
      });

      expect(
        screen.getByText("Quiz nie ma jeszcze osi poziomej w kompasie."),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Quiz nie ma jeszcze osi pionowej w kompasie."),
      ).toBeInTheDocument();
      expect(select(/Oś X \(kompas X\)/)).toHaveTextContent("Wybierz oś");
    });
  });

  describe("when a corner's colour is picked", () => {
    it("writes the palette colour under the corner's key", () => {
      const { onValueChange } = renderSettings();

      fireEvent.click(
        screen.getByRole("button", { name: "Kolor ćwiartki: prawy dół" }),
      );
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Niebieski" }));

      expect(onValueChange).toHaveBeenCalledWith(
        "color.bottomRight",
        ORIENTATION_PALETTE[21],
      );
    });
  });

  describe("given a phone", () => {
    it("opens the palette as a sheet and the names over the whole screen", () => {
      stubPhone(true);
      renderSettings();

      fireEvent.click(
        screen.getByRole("button", { name: "Kolor ćwiartki: lewa góra" }),
      );
      expect(screen.getByTestId("color-choice-backdrop")).toBeInTheDocument();
      fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });

      openNames();
      expect(screen.getByRole("dialog").className).toContain("h-dvh");
    });
  });

  describe("when Nazwy na mapie is pressed", () => {
    it("opens the names dialog with the axes' names", () => {
      renderSettings();

      expect(screen.queryByRole("dialog")).toBeNull();
      openNames();

      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(
        screen.getByRole("textbox", { name: "Budżet: lewa strona" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("textbox", { name: "Transport: góra" }),
      ).toBeInTheDocument();
    });

    it("falls back to Oś X and Oś Y when the compass has no axes", () => {
      renderSettings({ module: { ...MODULE, axisIds: [] } });
      openNames();

      expect(
        screen.getByRole("textbox", { name: "Oś X: lewa strona" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("textbox", { name: "Oś Y: góra" }),
      ).toBeInTheDocument();
    });
  });

  describe("when the names are saved", () => {
    it("writes changed names, removes those emptied everywhere and closes", () => {
      const { onValueChange, onValueRemove } = renderSettings();

      openNames();
      type("Środek", "Rynek");
      type("Lewa góra: krótka nazwa", "");
      type("Prawy dół: pełna nazwa", "");
      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));

      expect(onValueChange).toHaveBeenCalledWith("label.centre", {
        pl: "Rynek",
      });
      expect(onValueRemove).toHaveBeenCalledWith("label.topLeftModerateShort");
      expect(onValueChange).toHaveBeenCalledWith("label.bottomRightModerate", {
        en: "Drivers' city · Bold",
      });
      expect(onValueChange).toHaveBeenCalledTimes(2);
      expect(onValueRemove).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  describe("when the names dialog is cancelled", () => {
    it("closes without writing", () => {
      const { onValueChange, onValueRemove } = renderSettings();

      openNames();
      type("Środek", "Rynek");
      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(screen.queryByRole("dialog")).toBeNull();
      expect(onValueChange).not.toHaveBeenCalled();
      expect(onValueRemove).not.toHaveBeenCalled();
    });
  });
});
