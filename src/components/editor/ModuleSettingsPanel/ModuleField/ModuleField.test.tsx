import { i18n } from "@lingui/core";
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { ResultModuleType } from "@/types/results";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { ModuleSettingsFieldId } from "../ModuleSettingsPanel.constants";
import {
  createSettingsDraft,
  findSettingsModule,
  toSettingsData,
} from "../ModuleSettingsPanel.fixtures";
import { ModuleField } from "./ModuleField";
import type { ModuleFieldProps } from "./ModuleField.types";

const draft = createSettingsDraft();
const data = toSettingsData(draft, i18n);

const renderField = (
  field: ModuleSettingsFieldId,
  type: ResultModuleType,
  props: Partial<ModuleFieldProps> = {},
) => {
  const handlers = {
    onValueChange: vi.fn(),
    onValueRemove: vi.fn(),
    onOrientationsChange: vi.fn(),
    onAxesChange: vi.fn(),
    onEditAxes: vi.fn(),
  };

  renderWithI18n(
    <ModuleField
      field={field}
      module={findSettingsModule(draft, type)}
      isPhone={false}
      {...data}
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

describe("<ModuleField />", () => {
  describe("given the orientations field", () => {
    it("is labelled 'Orientacje' for a header", () => {
      renderField("orientations", "header");

      expect(screen.getByText("Orientacje")).toBeTruthy();
    });

    it("is labelled 'Archetypy' for archetypes and 'Cechy' for traits", () => {
      renderField("orientations", "archetype");

      expect(screen.getByText("Archetypy")).toBeTruthy();
    });

    it("is labelled 'Cechy' for traits", () => {
      renderField("orientations", "traits");

      expect(screen.getByText("Cechy")).toBeTruthy();
    });

    it("hands the module's whole new list on", () => {
      const { onOrientationsChange } = renderField("orientations", "header");

      fireEvent.keyDown(screen.getByRole("button", { name: "Orientacje" }), {
        key: "Enter",
      });
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Idee" }));

      expect(onOrientationsChange).toHaveBeenCalledTimes(1);
      expect(onOrientationsChange.mock.calls[0][0]).toHaveLength(5);
    });
  });

  describe("given the orientation field", () => {
    it("shows the one orientation of a single axis and hands on a list of one", () => {
      const { onOrientationsChange } = renderField(
        "orientation",
        "single_axis",
      );

      expect(screen.getByText("Samorządność")).toBeTruthy();

      fireEvent.keyDown(screen.getByRole("button", { name: /Orientacja/ }), {
        key: "Enter",
      });
      fireEvent.click(
        screen.getByRole("menuitemradio", { name: "Wolny rynek" }),
      );

      expect(onOrientationsChange).toHaveBeenCalledWith([
        data.orientationGroups[1].orientations[1].id,
      ]);
    });
  });

  describe("given the axis field", () => {
    it("shows the one axis of a double axis and hands on a list of one", () => {
      const { onAxesChange } = renderField("axis", "double_axis");

      expect(screen.getByText("Kto decyduje?")).toBeTruthy();

      fireEvent.keyDown(screen.getByRole("button", { name: /Oś/ }), {
        key: "Enter",
      });
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Budżet" }));

      expect(onAxesChange).toHaveBeenCalledWith([data.axes[1].id]);
    });
  });

  describe("given the axes field", () => {
    it("lists the module's axes and hands on the whole new list", () => {
      const { onAxesChange } = renderField("axes", "multi_axis");

      expect(screen.getAllByRole("listitem")).toHaveLength(2);

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń oś z modułu: Transport" }),
      );

      expect(onAxesChange).toHaveBeenCalledWith([data.axes[1].id]);
    });
  });

  describe("given the compass field", () => {
    it("renders the compass settings it is given", () => {
      renderField("compass", "nolan_chart", {
        compassSettings: <p>Ustawienia kompasu</p>,
      });

      expect(screen.getByText("Ustawienia kompasu")).toBeTruthy();
    });

    it("renders nothing without compass settings", () => {
      renderField("compass", "nolan_chart");

      expect(document.body.textContent).toBe("");
    });
  });

  describe("given the editAxes field", () => {
    it("is 'Edytuj oś' for a double axis and opens the drawer", () => {
      const { onEditAxes } = renderField("editAxes", "double_axis");

      fireEvent.click(screen.getByRole("button", { name: "Edytuj oś" }));

      expect(onEditAxes).toHaveBeenCalledTimes(1);
    });

    it("is 'Edytuj osie' for other modules", () => {
      renderField("editAxes", "multi_axis");

      expect(screen.getByRole("button", { name: "Edytuj osie" })).toBeTruthy();
    });
  });

  describe.each([
    ["lowMatch", "header", "Pokaż lidera", "named"],
    ["selection", "horizontal_bar", "Powiązane z liderem", "linked_to_leader"],
    ["groupBy", "multi_axis", "Kategoriami", "category"],
    ["axisScale", "double_axis", "Każda osobno", "separate"],
    ["axisScale", "multi_axis", "Każda osobno", "separate"],
    ["axisScale", "nolan_chart", "Każda osobno", "separate"],
  ] as const)("given the %s field", (field, type, choice, value) => {
    it("writes the picked choice under its key", () => {
      const { onValueChange } = renderField(field, type);

      fireEvent.click(screen.getByRole("radio", { name: choice }));

      expect(onValueChange).toHaveBeenCalledWith(field, value);
    });
  });

  describe("given the visibleRows field", () => {
    it("writes the new number of rows", () => {
      const { onValueChange } = renderField("visibleRows", "horizontal_bar");

      fireEvent.click(screen.getByRole("button", { name: "Więcej wierszy" }));

      expect(onValueChange).toHaveBeenCalledWith("visibleRows", 4);
    });
  });

  describe("given the marker field", () => {
    it("writes a typed place under the marker key", () => {
      const { onValueChange } = renderField("marker", "single_axis");

      fireEvent.change(screen.getByLabelText("Znacznik"), {
        target: { value: "70" },
      });

      expect(onValueChange).toHaveBeenCalledWith("marker", 70);
    });
  });

  describe.each([
    ["label.link", "Tekst przycisku", "header"],
    ["label.empty", "Tekst, gdy pusto", "horizontal_bar"],
    ["description", "Opis dla uczestnika", "header"],
  ] as const)("given the %s field", (field, label, type) => {
    it("writes the typed text in the editor's language", () => {
      const { onValueChange, onValueRemove } = renderField(field, type);

      fireEvent.change(screen.getByLabelText(label), {
        target: { value: "Nowy tekst" },
      });

      expect(onValueChange).toHaveBeenCalledWith(field, { pl: "Nowy tekst" });
      expect(onValueRemove).not.toHaveBeenCalled();
    });

    it("removes the key when the text is emptied in every language", () => {
      const { onValueChange, onValueRemove } = renderField(field, type);

      fireEvent.change(screen.getByLabelText(label), {
        target: { value: "" },
      });

      expect(onValueRemove).toHaveBeenCalledWith(field);
      expect(onValueChange).not.toHaveBeenCalled();
    });
  });

  describe("given a text also written in another language", () => {
    it("keeps the other language when the editor's language is emptied", () => {
      const module = findSettingsModule(draft, "header");
      const { onValueChange, onValueRemove } = renderField(
        "description",
        "header",
        {
          module: {
            ...module,
            values: [
              {
                key: "description",
                value: { pl: "Opis", en: "Description" },
              },
            ],
          },
        },
      );

      fireEvent.change(screen.getByLabelText("Opis dla uczestnika"), {
        target: { value: "" },
      });

      expect(onValueChange).toHaveBeenCalledWith("description", {
        en: "Description",
      });
      expect(onValueRemove).not.toHaveBeenCalled();
    });
  });
});
