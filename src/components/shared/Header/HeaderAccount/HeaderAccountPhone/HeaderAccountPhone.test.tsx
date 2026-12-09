import { act, fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";

import { HeaderAccountPhone } from "./HeaderAccountPhone";

const renderPhone = (signOut = vi.fn().mockResolvedValue(true)) => {
  const onNavigate = vi.fn();

  renderWithSession(
    <MemoryRouter>
      <HeaderAccountPhone
        account={createAuthAccount()}
        onNavigate={onNavigate}
      />
    </MemoryRouter>,
    createSessionValue({ signOut }),
  );

  return { onNavigate, signOut };
};

describe("HeaderAccountPhone", () => {
  describe("given a signed-in person", () => {
    it("shows who is signed in, with the initials", () => {
      renderPhone();

      expect(screen.getByText("Ala Nowak")).toBeInTheDocument();
      expect(screen.getByText("AN")).toBeInTheDocument();
    });

    it("lets a long name wrap instead of cutting it", () => {
      renderWithSession(
        <MemoryRouter>
          <HeaderAccountPhone
            account={createAuthAccount({
              name: "Aleksandra Konstantynopolitańczykiewiczówna",
            })}
          />
        </MemoryRouter>,
        createSessionValue(),
      );

      const name = screen.getByText(
        "Aleksandra Konstantynopolitańczykiewiczówna",
      );
      expect(name).not.toHaveClass("truncate");
      expect(name).toHaveClass("wrap-break-word");
    });

    it("signs out and closes the menu", async () => {
      const { onNavigate, signOut } = renderPhone();

      await act(async () =>
        fireEvent.click(screen.getByRole("button", { name: "Wyloguj się" })),
      );

      expect(signOut).toHaveBeenCalledOnce();
      expect(onNavigate).toHaveBeenCalledOnce();
    });

    it("keeps the menu open and says so when signing out fails", async () => {
      const { onNavigate } = renderPhone(vi.fn().mockResolvedValue(false));

      await act(async () =>
        fireEvent.click(screen.getByRole("button", { name: "Wyloguj się" })),
      );

      expect(onNavigate).not.toHaveBeenCalled();
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się wylogować. Spróbuj jeszcze raz.",
      );
    });
  });

  describe("given an admin", () => {
    it("leads to the moderation panel before signing out, and closes the menu", () => {
      const onNavigate = vi.fn();

      renderWithSession(
        <MemoryRouter>
          <HeaderAccountPhone
            account={createAuthAccount({ roles: ["CREATOR", "ADMIN"] })}
            onNavigate={onNavigate}
          />
        </MemoryRouter>,
        createSessionValue(),
      );

      const link = screen.getByRole("link", { name: "Moderacja" });

      expect(link).toHaveAttribute("href", "/admin");
      expect(
        link.compareDocumentPosition(
          screen.getByRole("button", { name: "Wyloguj się" }),
        ) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();

      fireEvent.click(link);

      expect(onNavigate).toHaveBeenCalled();
    });
  });

  describe("given a reviewer who is not an admin", () => {
    it("leads to the moderation panel", () => {
      renderWithSession(
        <MemoryRouter>
          <HeaderAccountPhone
            account={createAuthAccount({ roles: ["CREATOR", "REVIEWER"] })}
            onNavigate={vi.fn()}
          />
        </MemoryRouter>,
        createSessionValue(),
      );

      expect(screen.getByRole("link", { name: "Moderacja" })).toHaveAttribute(
        "href",
        "/admin",
      );
    });
  });

  describe("given someone with neither the admin nor the reviewer role", () => {
    it("has no link to the moderation panel", () => {
      renderPhone();

      expect(
        screen.queryByRole("link", { name: "Moderacja" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a build with the editor", () => {
    afterEach(() => {
      vi.unstubAllEnvs();
    });

    it("leads to the person's quizzes and their account, and closes the menu", () => {
      vi.stubEnv("VITE_EDITOR", "true");
      const onNavigate = vi.fn();

      renderWithSession(
        <MemoryRouter>
          <HeaderAccountPhone
            account={createAuthAccount()}
            onNavigate={onNavigate}
          />
        </MemoryRouter>,
        createSessionValue(),
      );

      expect(screen.getByRole("link", { name: "Moje quizy" })).toHaveAttribute(
        "href",
        "/editor",
      );
      const account = screen.getByRole("link", { name: "Konto" });
      expect(account).toHaveAttribute("href", "/account");

      fireEvent.click(account);

      expect(onNavigate).toHaveBeenCalledOnce();
    });

    it("has no link to the quizzes without the editor", () => {
      vi.stubEnv("VITE_EDITOR", "");
      renderPhone();

      expect(
        screen.queryByRole("link", { name: "Moje quizy" }),
      ).not.toBeInTheDocument();
    });
  });
});
