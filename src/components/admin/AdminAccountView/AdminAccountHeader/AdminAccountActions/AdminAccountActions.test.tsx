import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountActions } from "./AdminAccountActions";
import type { AdminAccountActionsProps } from "./AdminAccountActions.types";

const setup = (props: Partial<AdminAccountActionsProps> = {}) => {
  const onOpen = vi.fn();

  renderWithI18n(
    <AdminAccountActions
      status="ACTIVE"
      mfaEnabled
      isOwn={false}
      onOpen={onOpen}
      {...props}
    />,
  );

  return onOpen;
};

const buttons = () =>
  (screen.getAllByRole("button") as HTMLButtonElement[]).map((button) => [
    button.textContent,
    button.disabled,
  ]);

describe("<AdminAccountActions />", () => {
  describe("given an active account with two-step sign-in", () => {
    it("offers to suspend it and to turn two-step sign-in off, each opening its dialog", () => {
      const onOpen = setup();

      expect(buttons()).toEqual([
        ["Zawieś", false],
        ["Wyłącz logowanie dwuetapowe", false],
      ]);

      fireEvent.click(screen.getByRole("button", { name: "Zawieś" }));
      fireEvent.click(
        screen.getByRole("button", { name: "Wyłącz logowanie dwuetapowe" }),
      );

      expect(onOpen.mock.calls).toEqual([["suspend"], ["mfa-reset"]]);
    });
  });

  describe("given a suspended account without two-step sign-in", () => {
    it("offers only to reinstate it", () => {
      const onOpen = setup({ status: "SUSPENDED", mfaEnabled: false });

      expect(buttons()).toEqual([["Przywróć", false]]);

      fireEvent.click(screen.getByRole("button", { name: "Przywróć" }));

      expect(onOpen).toHaveBeenCalledWith("reinstate");
    });
  });

  describe("given the admin's own account", () => {
    it("shows the steps held", () => {
      const onOpen = setup({ isOwn: true });

      expect(buttons()).toEqual([
        ["Zawieś", true],
        ["Wyłącz logowanie dwuetapowe", true],
      ]);

      fireEvent.click(screen.getByRole("button", { name: "Zawieś" }));

      expect(onOpen).not.toHaveBeenCalled();
    });
  });
});
