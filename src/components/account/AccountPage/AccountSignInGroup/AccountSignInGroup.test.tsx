import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";

import { AccountSignInGroup } from "./AccountSignInGroup";

describe("<AccountSignInGroup />", () => {
  describe("given an account with a password", () => {
    it("shows the address it signs in with, with nothing to press", () => {
      renderWithSession(
        <AccountSignInGroup
          account={createAuthAccount({ signedInWith: "password" })}
          onSignOutEverywhere={vi.fn()}
        />,
      );

      expect(
        screen.getByRole("heading", { level: 2, name: "Logowanie" }),
      ).toBeVisible();
      expect(screen.getByText("E-mail")).toBeVisible();
      expect(screen.getByText("ala.nowak@example.com")).toBeVisible();
      expect(screen.queryByText("Przez Google")).not.toBeInTheDocument();
      expect(screen.getAllByRole("button")).toHaveLength(1);
    });
  });

  describe("given an account signed in with Google", () => {
    it("says so, with the address Google vouches for", () => {
      renderWithSession(
        <AccountSignInGroup
          account={createAuthAccount({ signedInWith: "google" })}
          onSignOutEverywhere={vi.fn()}
        />,
      );

      expect(screen.getByText("Przez Google")).toBeVisible();
      expect(screen.getByText("ala.nowak@example.com")).toBeVisible();
      expect(screen.queryByText("E-mail")).not.toBeInTheDocument();
    });
  });

  describe("given the sign-out on every device is pressed", () => {
    it("asks for the confirmation", () => {
      const onSignOutEverywhere = vi.fn();

      renderWithSession(
        <AccountSignInGroup
          account={createAuthAccount()}
          onSignOutEverywhere={onSignOutEverywhere}
        />,
      );
      expect(screen.getByText("Wyloguj wszędzie")).toBeVisible();
      fireEvent.click(
        screen.getByRole("button", { name: "Wyloguj ze wszystkich urządzeń" }),
      );

      expect(onSignOutEverywhere).toHaveBeenCalledOnce();
    });
  });
});
