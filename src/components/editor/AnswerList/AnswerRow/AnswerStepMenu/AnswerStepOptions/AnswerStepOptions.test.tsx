import { fireEvent, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AnswerStepOptions } from "./AnswerStepOptions";

describe("<AnswerStepOptions />", () => {
  describe("given the choices", () => {
    it("rings the current one and picks the one pressed", () => {
      const onPick = vi.fn();

      renderWithI18n(
        <AnswerStepOptions
          menuId="m"
          menuRef={createRef()}
          choices={["agree", null, "disagree"]}
          step={null}
          onPick={onPick}
        />,
      );

      const custom = screen.getByRole("menuitemradio", {
        name: "Własna odpowiedź",
      });

      expect(custom.getAttribute("aria-checked")).toBe("true");
      expect(custom.className).toContain("border-gi-primary");

      fireEvent.click(
        screen.getByRole("menuitemradio", { name: "Zgadzam się" }),
      );

      expect(onPick).toHaveBeenCalledWith("agree");
    });
  });
});
