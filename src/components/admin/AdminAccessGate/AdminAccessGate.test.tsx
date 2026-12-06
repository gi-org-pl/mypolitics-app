import { screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { ACCOUNT } from "@/services/auth/utils/account/readAccount.fixtures";
import type { AdminAccess } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccessGate } from "./AdminAccessGate";

const renderGate = (access: AdminAccess) =>
  renderWithI18n(
    <MemoryRouter initialEntries={["/admin"]}>
      <Routes>
        <Route
          path="/admin"
          element={
            <AdminAccessGate
              access={access}
              signInPath="/sign-in?next=%2Fadmin"
              onGoogleSignIn={vi.fn()}
              onRetry={vi.fn()}
            >
              <p>Panel</p>
            </AdminAccessGate>
          }
        />
        <Route path="/sign-in" element={<p>Logowanie</p>} />
      </Routes>
    </MemoryRouter>,
  );

describe("<AdminAccessGate />", () => {
  describe("while the session is read", () => {
    it("shows nothing", () => {
      const { container } = renderGate({ status: "loading" });

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given no session", () => {
    it("goes to the sign-in page", () => {
      renderGate({ status: "signed-out" });

      expect(screen.getByText("Logowanie")).toBeInTheDocument();
    });
  });

  describe("given an account without the admin role", () => {
    it("refuses", () => {
      renderGate({ status: "forbidden" });

      expect(
        screen.getByRole("heading", { name: "Brak dostępu" }),
      ).toBeInTheDocument();
      expect(screen.queryByText("Panel")).not.toBeInTheDocument();
    });
  });

  describe("given an admin signed in with a password", () => {
    it("asks for Google", () => {
      renderGate({ status: "google-required" });

      expect(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a session that cannot be read", () => {
    it("offers a retry", () => {
      renderGate({ status: "failed" });

      expect(
        screen.getByRole("button", { name: "Spróbuj ponownie" }),
      ).toBeInTheDocument();
    });
  });

  describe("given an admin with Google", () => {
    it("shows the panel", () => {
      renderGate({ status: "granted", account: ACCOUNT });

      expect(screen.getByText("Panel")).toBeInTheDocument();
    });
  });
});
