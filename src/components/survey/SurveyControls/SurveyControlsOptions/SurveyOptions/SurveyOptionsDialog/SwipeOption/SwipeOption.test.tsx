import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SwipeOption } from "./SwipeOption";

describe("<SwipeOption />", () => {
  it.each([true, false])(
    "given swiping on: %s shows it and hands on the other",
    (isOn) => {
      const onChange = vi.fn();
      renderWithI18n(<SwipeOption isOn={isOn} onChange={onChange} />);

      const option = screen.getByRole("switch", {
        name: "Odpowiadanie przesunięciem",
      });
      expect(option).toHaveAttribute("aria-checked", String(isOn));

      fireEvent.click(option);
      expect(onChange).toHaveBeenCalledWith(!isOn);
    },
  );

  it("has a picture for the eyes only", () => {
    renderWithI18n(<SwipeOption isOn onChange={vi.fn()} />);

    expect(screen.getByTestId("swipe-example")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
