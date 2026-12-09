import { act, fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { Account } from "@/types/auth";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";

import { HeaderAccountMenu } from "./HeaderAccountMenu";

const renderMenu = (
  account: Account = createAuthAccount(),
  signOut = vi.fn().mockResolvedValue(true),
) => {
  renderWithSession(
    <MemoryRouter>
      <HeaderAccountMenu account={account} />
    </MemoryRouter>,
    createSessionValue({ signOut }),
  );

  return {
    signOut,
    pill: screen.getByRole("button", { name: /Ala Nowak|Ola/ }),
  };
};

describe("HeaderAccountMenu", () => {
  describe("given the menu is closed", () => {
    it("shows the pill with the initials and the name, collapsed", () => {
      const { pill } = renderMenu();

      expect(pill).toHaveTextContent("ANAla Nowak");
      expect(pill).toHaveAttribute("aria-expanded", "false");
      expect(screen.queryByRole("group")).not.toBeInTheDocument();
    });
  });

  describe("given the pill is pressed", () => {
    it("opens the menu with the name, the provider and the address", () => {
      const { pill } = renderMenu();

      fireEvent.click(pill);

      const menu = screen.getByRole("group", { name: "Konto" });
      expect(pill).toHaveAttribute("aria-expanded", "true");
      expect(pill).toHaveAttribute("aria-controls", menu.id);
      expect(within(menu).getByText("ala.nowak@example.com")).toBeVisible();
      expect(within(menu).getByRole("img", { name: "Google" })).toBeVisible();
    });

    it("shows no provider mark for a session that started with a password", () => {
      const { pill } = renderMenu(
        createAuthAccount({ signedInWith: "password" }),
      );

      fireEvent.click(pill);

      const menu = screen.getByRole("group", { name: "Konto" });
      expect(within(menu).queryByRole("img", { name: "Google" })).toBeNull();
      expect(within(menu).getByText("ala.nowak@example.com")).toBeVisible();
    });
  });

  describe("given the menu is open", () => {
    it("closes on Escape and gives focus back to the pill", () => {
      const { pill } = renderMenu();
      fireEvent.click(pill);

      fireEvent.keyDown(within(screen.getByRole("group")).getByRole("button"), {
        key: "Escape",
      });

      expect(screen.queryByRole("group")).not.toBeInTheDocument();
      expect(pill).toHaveFocus();
    });

    it("signs out and closes", async () => {
      const { pill, signOut } = renderMenu();
      fireEvent.click(pill);

      await act(async () =>
        fireEvent.click(screen.getByRole("button", { name: "Wyloguj się" })),
      );

      expect(signOut).toHaveBeenCalledOnce();
      expect(screen.queryByRole("group")).not.toBeInTheDocument();
    });

    it("stays open and says so when signing out fails", async () => {
      const { pill } = renderMenu(
        createAuthAccount(),
        vi.fn().mockResolvedValue(false),
      );
      fireEvent.click(pill);

      await act(async () =>
        fireEvent.click(screen.getByRole("button", { name: "Wyloguj się" })),
      );

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się wylogować. Spróbuj jeszcze raz.",
      );
      expect(screen.getByRole("group")).toBeInTheDocument();
    });
  });

  describe("given an admin opens the menu", () => {
    it("leads to the moderation panel, above signing out", () => {
      const { pill } = renderMenu(
        createAuthAccount({ roles: ["CREATOR", "ADMIN"] }),
      );

      fireEvent.click(pill);

      const menu = screen.getByRole("group", { name: "Konto" });
      const link = within(menu).getByRole("link", { name: "Moderacja" });

      expect(link).toHaveAttribute("href", "/admin");
      expect(
        link.compareDocumentPosition(
          within(menu).getByRole("button", { name: "Wyloguj się" }),
        ) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });
  });

  describe("given a reviewer who is not an admin opens the menu", () => {
    it("leads to the moderation panel", () => {
      const { pill } = renderMenu(
        createAuthAccount({ roles: ["CREATOR", "REVIEWER"] }),
      );

      fireEvent.click(pill);

      expect(
        within(screen.getByRole("group", { name: "Konto" })).getByRole("link", {
          name: "Moderacja",
        }),
      ).toHaveAttribute("href", "/admin");
    });
  });

  describe("given someone with neither the admin nor the reviewer role opens the menu", () => {
    it("has no link to the moderation panel", () => {
      const { pill } = renderMenu();

      fireEvent.click(pill);

      expect(
        screen.queryByRole("link", { name: "Moderacja" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a build with the editor", () => {
    afterEach(() => {
      vi.unstubAllEnvs();
    });

    it("leads to the person's quizzes and their account", () => {
      vi.stubEnv("VITE_EDITOR", "true");
      const { pill } = renderMenu();

      fireEvent.click(pill);

      const menu = screen.getByRole("group", { name: "Konto" });
      expect(
        within(menu).getByRole("link", { name: "Moje quizy" }),
      ).toHaveAttribute("href", "/editor");
      expect(within(menu).getByRole("link", { name: "Konto" })).toHaveAttribute(
        "href",
        "/account",
      );
    });
  });

  describe("given a build without the editor", () => {
    afterEach(() => {
      vi.unstubAllEnvs();
    });

    it("leads to the account only", () => {
      vi.stubEnv("VITE_EDITOR", "");
      const { pill } = renderMenu();

      fireEvent.click(pill);

      const menu = screen.getByRole("group", { name: "Konto" });
      expect(
        within(menu).queryByRole("link", { name: "Moje quizy" }),
      ).not.toBeInTheDocument();
      expect(within(menu).getByRole("link", { name: "Konto" })).toBeVisible();
    });
  });
});
