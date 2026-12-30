import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ConsentCategoryToggle } from "./ConsentCategoryToggle";

const renderToggle = (isOn = false) => {
  const onChange = vi.fn();

  renderWithI18n(
    <ConsentCategoryToggle
      id="ga4"
      name="Google Analytics 4"
      description={createMessage("Monitorowanie ruchu")}
      isOn={isOn}
      onChange={onChange}
    />,
  );

  return { onChange };
};

describe("<ConsentCategoryToggle />", () => {
  describe("given a script", () => {
    it("names its switch and describes it", () => {
      renderToggle();

      expect(
        screen.getByRole("switch", { name: "Google Analytics 4" }),
      ).toHaveAccessibleDescription("Monitorowanie ruchu");
    });

    it("shows that its name can be pressed as well", () => {
      renderToggle();

      expect(screen.getByText("Google Analytics 4")).toHaveClass(
        "cursor-pointer",
      );
    });

    it("shows whether it is on", () => {
      renderToggle(true);

      expect(screen.getByRole("switch")).toBeChecked();
    });
  });

  describe("when the switch is pressed", () => {
    it("reports it", () => {
      const { onChange } = renderToggle();

      fireEvent.click(
        screen.getByRole("switch", { name: "Google Analytics 4" }),
      );

      expect(onChange).toHaveBeenCalledWith(true);
    });
  });
});
