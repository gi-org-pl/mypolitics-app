import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { AdminAccount } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountFacts } from "./AdminAccountFacts";

// A fictional account.
const ACCOUNT: AdminAccount = {
  id: "a1",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  roles: ["CREATOR", "ADMIN"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: true,
  createdAt: "2026-03-04",
};

const facts = () =>
  screen
    .getAllByRole("term")
    .map((term) => [term.textContent, term.nextElementSibling?.textContent]);

describe("<AdminAccountFacts />", () => {
  describe("given a confirmed account with two-step sign-in", () => {
    it("names the day it was made, both as on, and the roles", () => {
      renderWithI18n(<AdminAccountFacts account={ACCOUNT} />);

      expect(facts()).toEqual([
        ["Założone", "4 marca 2026"],
        ["Ostatnie logowanie", "brak danych"],
        ["E-mail", "Potwierdzony"],
        ["Logowanie dwuetapowe", "Włączone"],
        ["Role", "Administrator, Autor"],
      ]);
    });
  });

  describe("given an unconfirmed account without two-step sign-in or roles", () => {
    it("names both as off and no roles", () => {
      renderWithI18n(
        <AdminAccountFacts
          account={{
            ...ACCOUNT,
            emailVerified: false,
            mfaEnabled: false,
            roles: [],
          }}
        />,
      );

      expect(facts().slice(2)).toEqual([
        ["E-mail", "Niepotwierdzony"],
        ["Logowanie dwuetapowe", "Wyłączone"],
        ["Role", "brak"],
      ]);
    });
  });

  describe("given an account that signed in with Google", () => {
    it("names when and how", () => {
      renderWithI18n(
        <AdminAccountFacts
          account={{
            ...ACCOUNT,
            lastSignIn: {
              method: "google",
              signedInAt: "2026-12-05T12:00:00.000Z",
            },
          }}
        />,
      );

      const [, [name, value]] = facts();

      expect(name).toBe("Ostatnie logowanie");
      expect(value).toMatch(/grudnia 2026.*, Google$/);
    });
  });

  describe("given a sign-in by a way the app does not know", () => {
    it("names it as another way", () => {
      renderWithI18n(
        <AdminAccountFacts
          account={{
            ...ACCOUNT,
            lastSignIn: { signedInAt: "2026-12-05T12:00:00.000Z" },
          }}
        />,
      );

      expect(facts()[1][1]).toMatch(/, inny sposób$/);
    });
  });
});
