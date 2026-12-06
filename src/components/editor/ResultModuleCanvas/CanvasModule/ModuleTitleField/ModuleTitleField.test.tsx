import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleTitleField } from "./ModuleTitleField";

const renderField = (title: string) => {
  const onChange = vi.fn();

  renderWithI18n(
    <ModuleTitleField
      title={title}
      placeholder="Ranking"
      onChange={onChange}
    />,
  );

  return {
    onChange,
    field: screen.getByRole("textbox", {
      name: "Tytuł modułu",
    }) as HTMLInputElement,
  };
};

describe("<ModuleTitleField />", () => {
  describe("given no title", () => {
    it("shows the type's name in its place", () => {
      const { field } = renderField("");

      expect(field.value).toBe("");
      expect(field.placeholder).toBe("Ranking");
    });
  });

  describe("when a title is typed and Enter pressed", () => {
    it("saves it", () => {
      const { field, onChange } = renderField("Komitety");

      fireEvent.focus(field);
      fireEvent.change(field, { target: { value: "Komitety miejskie" } });
      fireEvent.keyDown(field, { key: "Enter" });
      fireEvent.blur(field);

      expect(onChange).toHaveBeenCalledWith("Komitety miejskie");
    });
  });
});
