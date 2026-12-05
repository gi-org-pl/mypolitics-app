import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AnswerScaleButton } from "./AnswerScaleButton";

describe("<AnswerScaleButton />", () => {
  describe("when pressed", () => {
    it("adds the scale", () => {
      const onAddScale = vi.fn();

      renderWithI18n(<AnswerScaleButton onAddScale={onAddScale} />);
      fireEvent.click(
        screen.getByRole("button", {
          name: "Dodaj skalę zgadzam się / nie zgadzam",
        }),
      );

      expect(onAddScale).toHaveBeenCalledTimes(1);
    });
  });
});
