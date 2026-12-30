import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EffectArrow } from "./EffectArrow";

describe("<EffectArrow />", () => {
  it("points the way it is given, for the eyes alone", () => {
    render(<EffectArrow angle={90} />);

    const arrow = screen.getByTestId("effect-arrow");

    expect(arrow.style.rotate).toBe("90deg");
    expect(arrow).toHaveAttribute("aria-hidden", "true");
  });
});
