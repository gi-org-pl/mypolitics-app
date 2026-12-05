import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ConsentSettingsCategory } from "./ConsentSettingsCategory";

const renderCategory = (
  props: Partial<Parameters<typeof ConsentSettingsCategory>[0]> = {},
) => {
  const onChange = vi.fn();

  renderWithI18n(
    <ul>
      <ConsentSettingsCategory
        id="analytics"
        label={createMessage("Analityczne")}
        description={createMessage(
          "Pomagają nam zrozumieć, jak korzystasz z serwisu.",
        )}
        scripts={[]}
        isRequired={false}
        isOn={false}
        onChange={onChange}
        {...props}
      />
    </ul>,
  );

  return { onChange };
};

describe("<ConsentSettingsCategory />", () => {
  describe("given an optional category", () => {
    it("names its switch and describes it", () => {
      renderCategory();

      expect(
        screen.getByRole("checkbox", { name: "Analityczne" }),
      ).toHaveAccessibleDescription(
        "Pomagają nam zrozumieć, jak korzystasz z serwisu.",
      );
    });

    it("reports the switch when it is pressed", () => {
      const { onChange } = renderCategory();

      fireEvent.click(screen.getByRole("checkbox", { name: "Analityczne" }));

      expect(onChange).toHaveBeenCalledWith(true);
    });
  });

  describe("given a required category", () => {
    it("is on and cannot be switched", () => {
      renderCategory({ isRequired: true, isOn: true });

      expect(screen.getByRole("checkbox")).toBeChecked();
      expect(screen.getByRole("checkbox")).toBeDisabled();
    });
  });

  describe("given the scripts a category lets in", () => {
    it("names them after the description", () => {
      renderCategory({ scripts: ["Google Tag Manager", "Google Analytics 4"] });

      expect(screen.getByRole("listitem")).toHaveTextContent(
        "Narzędzia: Google Tag Manager, Google Analytics 4.",
      );
    });

    it("names none when it lets none in", () => {
      renderCategory();

      expect(screen.getByRole("listitem")).not.toHaveTextContent("Narzędzia");
    });
  });
});
