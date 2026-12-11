import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduLessonStep } from "./EduLessonStep";

describe("<EduLessonStep />", () => {
  describe("given a step and its number", () => {
    it("shows the number, the name and what happens", () => {
      renderWithI18n(
        <ol>
          <EduLessonStep
            number={2}
            step={{
              id: "introduction",
              title: createMessage("Wprowadzenie"),
              text: createMessage("Ustalacie zasady rozmowy."),
            }}
          />
        </ol>,
      );

      expect(screen.getByText("2")).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("Wprowadzenie")).toBeInTheDocument();
      expect(screen.getByText("Ustalacie zasady rozmowy.")).toBeInTheDocument();
    });
  });
});
