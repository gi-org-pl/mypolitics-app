import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StartButtonProgressStrip } from "./StartButtonProgressStrip";

describe("<StartButtonProgressStrip />", () => {
  describe("when drawn", () => {
    it("is a bar of six segments in the quiz colours that grow from the left one after another", () => {
      const { container } = render(<StartButtonProgressStrip />);
      const strip = container.firstElementChild;
      const segments = strip?.children ?? [];

      expect(strip).toHaveAttribute("aria-hidden", "true");
      expect(segments).toHaveLength(6);
      expect(segments[0]).toHaveClass(
        "bg-mp-red",
        "origin-left",
        "scale-x-0",
        "group-hover:scale-x-100",
      );
      expect(segments[3]).toHaveClass(
        "bg-mp-orange",
        "group-focus-visible:delay-150",
      );
    });
  });
});
