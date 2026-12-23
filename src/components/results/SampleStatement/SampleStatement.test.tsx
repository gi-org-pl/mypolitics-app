import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SampleStatement } from "./SampleStatement";

describe("<SampleStatement />", () => {
  describe("given several statements", () => {
    it("shows the asked one, and only keeps the room of the others", () => {
      renderWithI18n(
        <SampleStatement texts={["Pierwsze.", "Drugie."]} index={1} />,
      );

      expect(screen.getByText("Drugie.").closest(".invisible")).toBeNull();
      expect(
        screen.getByText("Pierwsze.").closest(".invisible"),
      ).toBeInTheDocument();
    });
  });
});
