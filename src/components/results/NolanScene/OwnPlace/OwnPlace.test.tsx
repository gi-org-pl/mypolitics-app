import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { OwnPlace } from "./OwnPlace";

describe("<OwnPlace />", () => {
  it("stands on the map where the point was, unseen by a screen reader", () => {
    render(<OwnPlace point={{ x: 0, y: 1 }} />);

    const place = screen.getByTestId("own-place");

    expect(place).toHaveStyle({ "--nolan-x": "50%", "--nolan-y": "0%" });
    expect(place).toHaveAttribute("aria-hidden", "true");
  });
});
