import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SummaryActions } from "./SummaryActions";

describe("<SummaryActions />", () => {
  describe("given a comparison that can be saved", () => {
    it("offers to save it as a link, then to end it", () => {
      const onSaveLink = vi.fn();
      const onEnd = vi.fn();

      renderWithI18n(<SummaryActions onSaveLink={onSaveLink} onEnd={onEnd} />);

      expect(
        screen.getAllByRole("button").map((button) => button.textContent),
      ).toEqual(["Zapisz jako link", "Cofnij porównanie"]);

      fireEvent.click(screen.getByRole("button", { name: "Zapisz jako link" }));
      fireEvent.click(
        screen.getByRole("button", { name: "Cofnij porównanie" }),
      );

      expect(onSaveLink).toHaveBeenCalledOnce();
      expect(onEnd).toHaveBeenCalledOnce();
    });
  });

  describe("given a copied link", () => {
    it("says so in place of the control", () => {
      renderWithI18n(
        <SummaryActions isLinkCopied onSaveLink={vi.fn()} onEnd={vi.fn()} />,
      );

      expect(
        screen.getByRole("button", { name: "Link skopiowany" }),
      ).toBeVisible();
      expect(
        screen.queryByRole("button", { name: "Zapisz jako link" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a comparison with no link", () => {
    it("offers only to end it", () => {
      renderWithI18n(<SummaryActions onEnd={vi.fn()} />);

      expect(
        screen.getAllByRole("button").map((button) => button.textContent),
      ).toEqual(["Cofnij porównanie"]);
    });
  });

  describe("given a label of the control that ends it", () => {
    it("says that label", () => {
      renderWithI18n(
        <SummaryActions endLabel="Wróć do grupy" onEnd={vi.fn()} />,
      );

      expect(
        screen.getByRole("button", { name: "Wróć do grupy" }),
      ).toBeVisible();
      expect(
        screen.queryByRole("button", { name: "Cofnij porównanie" }),
      ).not.toBeInTheDocument();
    });
  });
});
