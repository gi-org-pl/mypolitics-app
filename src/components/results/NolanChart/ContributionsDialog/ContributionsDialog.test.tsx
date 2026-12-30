import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { RESULT_CONTRIBUTIONS } from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ContributionsDialog } from "./ContributionsDialog";
import type { ContributionsDialogProps } from "./ContributionsDialog.types";

const renderDialog = (props: Partial<ContributionsDialogProps> = {}) => {
  const onClose = vi.fn();

  renderWithI18n(
    <ContributionsDialog
      contributions={RESULT_CONTRIBUTIONS}
      horizontalName="gospodarczo"
      verticalName="światopoglądowo"
      position={null}
      isOpen
      onClose={onClose}
      {...props}
    />,
  );

  return { onClose };
};

const findStage = () =>
  screen.findByTestId("scene-stage", {}, { timeout: 10_000 });

const WAY =
  "1. Światopogląd: lekko w prawo i wyraźnie w dół. 2. Gospodarka: wyraźnie w lewo i lekko w dół.";

describe("<ContributionsDialog />", () => {
  describe("given it is open", () => {
    it("is named after what it explains and described by the way in words", () => {
      renderDialog();

      const dialog = screen.getByRole("dialog", { name: "Droga do wyniku" });

      expect(dialog).toHaveAccessibleDescription(WAY);
    });

    it("loads the way to the result, and puts the author's words beside it", async () => {
      renderDialog({ note: "Dwie osie miasta." });

      expect(await findStage()).toBeInTheDocument();
      expect(screen.getByRole("img", { name: WAY })).toBeInTheDocument();
      expect(screen.getAllByRole("switch")).toHaveLength(2);
      expect(screen.getByText("Dwie osie miasta.")).toBeVisible();
    });

    it("lists the answers of each axis under a heading of the axis", async () => {
      renderDialog();
      await findStage();

      expect(
        screen.getByRole("heading", { level: 4, name: "Gospodarczo" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { level: 4, name: "Światopoglądowo" }),
      ).toBeInTheDocument();

      for (const list of screen.getAllByRole("list"))
        expect(within(list).getAllByRole("listitem")).toHaveLength(3);
    });

    it("closes with its button", () => {
      const { onClose } = renderDialog();

      fireEvent.click(screen.getByRole("button", { name: "Zamknij okno" }));

      expect(onClose).toHaveBeenCalled();
    });
  });

  describe("given it is closed", () => {
    it("renders no dialog", () => {
      renderDialog({ isOpen: false });

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
