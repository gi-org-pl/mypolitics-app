import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RESULTS_SHEET_CLASS_NAME } from "@/constants/results";

import { QuizLandingExamplesSkeleton } from "./QuizLandingExamplesSkeleton";
import {
  MODULES,
  PICKER_WIDTHS,
} from "./QuizLandingExamplesSkeleton.constants";

describe("<QuizLandingExamplesSkeleton />", () => {
  describe("while the quiz is on its way", () => {
    it("draws the picker of the examples over the sheet of a result", () => {
      const { container } = render(<QuizLandingExamplesSkeleton />);
      const sheet = container.getElementsByClassName(
        RESULTS_SHEET_CLASS_NAME,
      )[0];

      expect(container.querySelectorAll(".size-16")).toHaveLength(
        PICKER_WIDTHS.length,
      );
      expect(sheet.querySelectorAll("hr")).toHaveLength(MODULES.length);
    });
  });
});
