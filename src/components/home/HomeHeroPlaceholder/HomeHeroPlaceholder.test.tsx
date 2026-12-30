import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HomeHeroPlaceholder } from "./HomeHeroPlaceholder";

describe("<HomeHeroPlaceholder />", () => {
  it("holds the place of the hero and says nothing", () => {
    const { container } = render(<HomeHeroPlaceholder />);

    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    expect(container).toHaveTextContent("");
  });
});
