import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizAddress } from "./AdminQuizAddress";

describe("<AdminQuizAddress />", () => {
  describe("given a quiz without an address", () => {
    it("says so in red", () => {
      renderWithI18n(<AdminQuizAddress slugs={[]} />);

      expect(screen.getByText("Brak adresu")).toHaveClass("text-gi-red");
    });
  });

  describe("given one address", () => {
    it("shows it", () => {
      renderWithI18n(<AdminQuizAddress slugs={["woda"]} />);

      expect(screen.getByText("woda")).toBeInTheDocument();
    });
  });

  describe("given more addresses", () => {
    it("shows the main one and how many more there are", () => {
      renderWithI18n(<AdminQuizAddress slugs={["woda", "deszcz", "rzeka"]} />);

      expect(screen.getByText("woda +2")).toBeInTheDocument();
    });
  });

  describe("given the small size", () => {
    it("writes the address smaller", () => {
      const { container } = renderWithI18n(
        <AdminQuizAddress slugs={["woda"]} size="small" />,
      );

      expect(container.firstChild).toHaveClass("text-[13px]");
    });
  });
});
