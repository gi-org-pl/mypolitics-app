import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { OwnPlace } from "./OwnPlace";

describe("<OwnPlace />", () => {
  it("stands on the map where the point was, unseen by a screen reader", () => {
    render(<OwnPlace place={{ x: 0.5, y: 0 }} />);

    const place = screen.getByTestId("own-place");

    expect(place).toHaveStyle({ left: "50%", top: "0%" });
    expect(place).toHaveAttribute("aria-hidden", "true");
  });
});
