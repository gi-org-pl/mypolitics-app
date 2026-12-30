import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AuthorNoteMark } from "./AuthorNoteMark";

describe("<AuthorNoteMark />", () => {
  it("draws a speech bubble, hidden from assistive technology", () => {
    const { container } = render(<AuthorNoteMark />);

    expect(container.querySelector(".mask-contain")).toBeInTheDocument();
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });
});
