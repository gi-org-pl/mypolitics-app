import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ConsentCategoryToggle } from "./ConsentCategoryToggle";

const renderToggle = (
  props: Partial<Parameters<typeof ConsentCategoryToggle>[0]> = {},
) => {
  const onChange = vi.fn();

  renderWithI18n(
    <ConsentCategoryToggle
      id="analytics"
      label={createMessage("Analityczne")}
      description={createMessage("Pomagają nam zrozumieć serwis.")}
      scripts={[]}
      isRequired={false}
      isOn={false}
      onChange={onChange}
      {...props}
    />,
  );

  return { onChange };
};

describe("<ConsentCategoryToggle />", () => {
  describe("given an optional category", () => {
    it("names its switch and describes it", () => {
      renderToggle();

      expect(
        screen.getByRole("switch", { name: "Analityczne" }),
      ).toHaveAccessibleDescription("Pomagają nam zrozumieć serwis.");
    });

    it("reports the switch when it is pressed", () => {
      const { onChange } = renderToggle();

      fireEvent.click(screen.getByRole("switch", { name: "Analityczne" }));

      expect(onChange).toHaveBeenCalledWith(true);
    });
  });

  describe("given a required category", () => {
    it("is on and cannot be switched", () => {
      renderToggle({ isRequired: true, isOn: true });

      expect(screen.getByRole("switch")).toBeChecked();
      expect(screen.getByRole("switch")).toBeDisabled();
    });
  });

  describe("given the scripts a category lets in", () => {
    it("names them after the description", () => {
      renderToggle({ scripts: ["Google Tag Manager", "Google Analytics 4"] });

      expect(
        screen.getByText(/Narzędzia: Google Tag Manager, Google Analytics 4\./),
      ).toBeInTheDocument();
    });

    it("names none when it lets none in", () => {
      renderToggle();

      expect(screen.queryByText(/Narzędzia/)).not.toBeInTheDocument();
    });
  });
});
