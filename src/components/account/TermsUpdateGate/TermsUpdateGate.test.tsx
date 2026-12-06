import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeAll, describe, expect, it } from "vitest";

import type { AuthSession } from "@/types/auth";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";

import { TermsUpdateGate } from "./TermsUpdateGate";

const outdated: AuthSession = {
  status: "signed-in",
  account: createAuthAccount({ termsUpToDate: false }),
};

const renderGate = (session: AuthSession, path: string) =>
  renderWithSession(
    <MemoryRouter initialEntries={[path]}>
      <TermsUpdateGate />
    </MemoryRouter>,
    createSessionValue({ session }),
  );

// The dialog is downloaded on demand; in a busy test run its first import
// can take longer than a query waits, so it is imported once up front, as a
// browser that has it in its cache would.
beforeAll(async () => {
  await import("@/components/account/TermsUpdateDialog/TermsUpdateDialog");
});

describe("TermsUpdateGate", () => {
  describe("given an account with terms that changed, on the editor", () => {
    it("asks to accept them", async () => {
      renderGate(outdated, "/editor/new");

      expect(
        await screen.findByRole("dialog", { name: "Zmieniliśmy Regulamin" }),
      ).toBeInTheDocument();
    });
  });

  describe("given the same account on a quiz", () => {
    it("asks nothing", () => {
      renderGate(outdated, "/quizzes/mypolitics");

      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  describe("given an account with the current terms", () => {
    it("asks nothing", () => {
      renderGate(
        { status: "signed-in", account: createAuthAccount() },
        "/editor/new",
      );

      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  describe("given no session", () => {
    it("asks nothing", () => {
      renderGate({ status: "signed-out" }, "/editor/new");

      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });
});
