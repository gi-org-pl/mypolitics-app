import { i18n } from "@lingui/core";
import { fireEvent, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ResultModuleType } from "@/types/results";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";
import { ModuleSettingsPanel } from "./ModuleSettingsPanel";
import { MODULE_SETTINGS_FIELDS } from "./ModuleSettingsPanel.constants";
import {
  createSettingsDraft,
  findSettingsModule,
  toSettingsData,
} from "./ModuleSettingsPanel.fixtures";
import type { ModuleSettingsPanelProps } from "./ModuleSettingsPanel.types";

const draft = createSettingsDraft();
const data = toSettingsData(draft, i18n);

const renderPanel = (
  type: ResultModuleType,
  props: Partial<ModuleSettingsPanelProps> = {},
) => {
  const handlers = {
    onValueChange: vi.fn(),
    onValueRemove: vi.fn(),
    onOrientationsChange: vi.fn(),
    onAxesChange: vi.fn(),
    onEditAxes: vi.fn(),
    onDelete: vi.fn(),
    onClose: vi.fn(),
  };

  renderWithI18n(
    <ModuleSettingsPanel
      module={findSettingsModule(draft, type)}
      {...data}
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

describe("ModuleSettingsPanel", () => {
  describe("given a module of a type", () => {
    it("is headed 'Ustawienia: {type}' and named by that heading", () => {
      renderPanel("horizontal_bar");

      const heading = screen.getByRole("heading", { level: 2 });

      expect(heading.textContent).toMatch(/^Ustawienia: .+/);
      expect(
        screen.getByRole("region", { name: heading.textContent as string }),
      ).toBeTruthy();
    });

    it("takes the focus when it opens", () => {
      renderPanel("header");

      expect(document.activeElement).toBe(screen.getByRole("region"));
    });
  });

  describe.each([
    [
      "header",
      ["Orientacje", "Słaby wynik", "Tekst przycisku", "Opis dla uczestnika"],
    ],
    ["single_axis", ["Orientacja", "Znacznik", "Opis dla uczestnika"]],
    [
      "double_axis",
      ["Oś", "Edytuj oś", "Procenty stron", "Znacznik", "Opis dla uczestnika"],
    ],
    [
      "multi_axis",
      [
        "Osie",
        "Grupuj",
        "Procenty stron",
        "Znacznik",
        "Edytuj osie",
        "Opis dla uczestnika",
      ],
    ],
    [
      "horizontal_bar",
      [
        "Orientacje",
        "Wybór",
        "Grupuj",
        "Widoczne wiersze",
        "Tekst, gdy pusto",
        "Opis dla uczestnika",
      ],
    ],
    ["archetype", ["Archetypy", "Słaby wynik", "Opis dla uczestnika"]],
    ["traits", ["Cechy", "Opis dla uczestnika"]],
  ] as const)("given a %s module", (type, labels) => {
    it("shows its fields in the order of the frames, then the delete button", () => {
      renderPanel(type);

      const region = screen.getByRole("region");
      const text = region.textContent as string;
      const positions = [...labels, "Usuń moduł"].map((label) =>
        text.indexOf(label),
      );

      expect(positions.every((position) => position >= 0)).toBe(true);
      expect(positions).toEqual([...positions].sort((a, b) => a - b));
      expect(MODULE_SETTINGS_FIELDS[type].length).toBeGreaterThan(0);
    });
  });

  describe("given the compass", () => {
    it("shows the compass settings above its description", () => {
      renderPanel("nolan_chart", {
        compassSettings: <p>Ustawienia kompasu</p>,
      });

      const text = screen.getByRole("region").textContent as string;

      expect(text.indexOf("Ustawienia kompasu")).toBeGreaterThanOrEqual(0);
      expect(text.indexOf("Ustawienia kompasu")).toBeLessThan(
        text.indexOf("Opis dla uczestnika"),
      );
      expect(screen.getByRole("button", { name: "Edytuj osie" })).toBeTruthy();
    });
  });

  describe("given a type the table has no fields for", () => {
    it.each(["hologram", "constructor"])(
      "shows the heading and the delete button only for %s",
      (type) => {
        renderPanel("single_axis", {
          module: { ...findSettingsModule(draft, "single_axis"), type },
        });

        expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(
          `Ustawienia: ${type}`,
        );
        expect(screen.getByRole("button", { name: "Usuń moduł" })).toBeTruthy();
        expect(screen.queryByLabelText("Opis dla uczestnika")).toBeNull();
      },
    );
  });

  describe("given a phone", () => {
    beforeEach(() => {
      stubReducedMotion(true); // every media query matches, so a phone's too
    });

    afterEach(() => {
      vi.unstubAllGlobals();
    });

    it("is a dialog that takes the focus and keeps it inside", () => {
      renderPanel("header");
      const sheet = screen.getByRole("dialog", { name: /^Ustawienia: / });

      expect(sheet).toHaveAttribute("aria-modal", "true");
      expect(sheet).toHaveFocus();

      fireEvent.keyDown(sheet, { key: "Tab", shiftKey: true });

      expect(screen.getByRole("button", { name: "Usuń moduł" })).toHaveFocus();
    });

    it("closes on Escape, but not while the delete confirmation is open", () => {
      const { onClose } = renderPanel("header");
      const sheet = screen.getByRole("dialog", { name: /^Ustawienia: / });

      fireEvent.keyDown(sheet, { key: "Escape" });
      expect(onClose).toHaveBeenCalledTimes(1);

      fireEvent.click(screen.getByRole("button", { name: "Usuń moduł" }));
      fireEvent.keyDown(sheet, { key: "Escape" });
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the cross is pressed", () => {
    it("closes", () => {
      const { onClose } = renderPanel("header");

      fireEvent.click(
        screen.getByRole("button", { name: "Zamknij ustawienia modułu" }),
      );

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("when Escape is pressed", () => {
    it("closes", () => {
      const { onClose } = renderPanel("header");

      fireEvent.keyDown(screen.getByRole("region"), { key: "Escape" });

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("ignores other keys", () => {
      const { onClose } = renderPanel("header");

      fireEvent.keyDown(screen.getByRole("region"), { key: "a" });

      expect(onClose).not.toHaveBeenCalled();
    });

    it("does not close while the delete confirmation is open", () => {
      const { onClose } = renderPanel("header");

      fireEvent.click(screen.getByRole("button", { name: "Usuń moduł" }));
      fireEvent.keyDown(screen.getByRole("region"), { key: "Escape" });

      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe("when the dimmed editor behind it is pressed", () => {
    it("closes", () => {
      const { onClose } = renderPanel("header");

      fireEvent.click(document.querySelector("div.fixed.inset-0") as Element);

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("when 'Usuń moduł' is pressed", () => {
    it("asks first, naming the module by its type", () => {
      const { onDelete } = renderPanel("traits");

      fireEvent.click(screen.getByRole("button", { name: "Usuń moduł" }));

      const dialog = screen.getByRole("dialog");

      expect(dialog.textContent).toMatch(/Usunąć moduł „.+”\?/);
      expect(onDelete).not.toHaveBeenCalled();
    });

    it("names the module by its title when it has one", () => {
      renderPanel("traits", {
        module: {
          ...findSettingsModule(draft, "traits"),
          values: [{ key: "title", value: { pl: "Moje cechy" } }],
        },
      });

      fireEvent.click(screen.getByRole("button", { name: "Usuń moduł" }));

      expect(
        within(screen.getByRole("dialog")).getByText(
          "Usunąć moduł „Moje cechy”?",
        ),
      ).toBeTruthy();
    });

    it("deletes once the slider is pushed to the end", () => {
      const { onDelete } = renderPanel("header");

      fireEvent.click(screen.getByRole("button", { name: "Usuń moduł" }));
      fireEvent.keyDown(screen.getByRole("slider"), { key: "End" });

      expect(onDelete).toHaveBeenCalledTimes(1);
    });

    it("keeps the module when the question is cancelled", () => {
      const { onDelete, onClose } = renderPanel("header");

      fireEvent.click(screen.getByRole("button", { name: "Usuń moduł" }));
      fireEvent.keyDown(screen.getByRole("slider"), { key: "Escape" });

      expect(onDelete).not.toHaveBeenCalled();
      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe("when a value is typed into a field", () => {
    it("writes a value the key table takes", () => {
      const { onValueChange } = renderPanel("single_axis");

      fireEvent.change(screen.getByLabelText("Znacznik"), {
        target: { value: "70" },
      });

      expect(onValueChange).toHaveBeenCalledWith("marker", 70);
    });
  });

  describe("when a text is emptied", () => {
    it("takes the key out", () => {
      const { onValueRemove } = renderPanel("single_axis");

      fireEvent.change(screen.getByLabelText("Opis dla uczestnika"), {
        target: { value: "" },
      });

      expect(onValueRemove).toHaveBeenCalledWith("description");
    });
  });

  describe("when 'Edytuj osie' is pressed", () => {
    it("opens the axis drawer", () => {
      const { onEditAxes } = renderPanel("multi_axis");

      fireEvent.click(screen.getByRole("button", { name: "Edytuj osie" }));

      expect(onEditAxes).toHaveBeenCalledTimes(1);
    });
  });

  it("Values the key table refuses are shown as errors and not written", () => {
    const { onValueChange } = renderPanel("single_axis");
    const box = screen.getByLabelText("Znacznik");

    fireEvent.change(box, { target: { value: "150" } });

    expect(screen.getByRole("alert").textContent).toBe(
      "Wpisz liczbę od 0 do 100.",
    );
    expect(onValueChange).not.toHaveBeenCalled();

    fireEvent.change(box, { target: { value: "abc" } });

    expect(screen.getByRole("alert").textContent).toBe(
      "Wpisz liczbę od 0 do 100.",
    );
    expect(onValueChange).not.toHaveBeenCalled();

    fireEvent.change(box, { target: { value: "70" } });

    expect(screen.queryByRole("alert")).toBeNull();
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith("marker", 70);
  });
});
