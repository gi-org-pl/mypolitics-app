import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizParts } from "./AdminQuizParts";

const setup = () => {
  const onChange = vi.fn();

  renderWithI18n(
    <AdminQuizParts part="settings" onChange={onChange}>
      Adresy
    </AdminQuizParts>,
  );

  return onChange;
};

describe("<AdminQuizParts />", () => {
  describe("given an open part", () => {
    it("shows it as the panel of its tab, beside the tab of the other", () => {
      setup();

      expect(
        screen.getAllByRole("tab").map(({ textContent }) => textContent),
      ).toEqual(["Ustawienia", "Wyniki"]);
      expect(
        screen.getByRole("tabpanel", { name: "Ustawienia" }),
      ).toHaveTextContent("Adresy");
    });
  });

  describe("when another tab is pressed", () => {
    it("asks for its part", () => {
      const onChange = setup();

      fireEvent.click(screen.getByRole("tab", { name: "Wyniki" }));

      expect(onChange).toHaveBeenCalledExactlyOnceWith("results");
    });
  });
});
