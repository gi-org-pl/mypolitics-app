import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { VersionChoiceButtons } from "./VersionChoiceButtons";

const setup = (blockingCount = 0) => {
  const onSaveAsNew = vi.fn();
  const onPublishVersion = vi.fn();

  renderWithI18n(
    <VersionChoiceButtons
      blockingCount={blockingCount}
      onSaveAsNew={onSaveAsNew}
      onPublishVersion={onPublishVersion}
    />,
  );

  return { onSaveAsNew, onPublishVersion };
};

describe("<VersionChoiceButtons />", () => {
  describe("given nothing that blocks sending", () => {
    it("offers both ways, each to its own action", () => {
      const { onSaveAsNew, onPublishVersion } = setup();

      fireEvent.click(
        screen.getByRole("button", { name: "Zapisz jako nowy quiz" }),
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Opublikuj nową wersję" }),
      );

      expect(onSaveAsNew).toHaveBeenCalledTimes(1);
      expect(onPublishVersion).toHaveBeenCalledTimes(1);
    });
  });

  describe("given things that block sending", () => {
    it("disables both and says why", () => {
      setup(2);

      const reason = screen.getByText("Uzupełnij 2 rzeczy, aby wysłać");

      for (const name of ["Zapisz jako nowy quiz", "Opublikuj nową wersję"]) {
        const button = screen.getByRole("button", { name });

        expect(button).toBeDisabled();
        expect(button).toHaveAttribute("aria-describedby", reason.id);
      }
    });
  });
});
