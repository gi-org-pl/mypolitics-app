import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizOwnerName } from "./AdminQuizOwnerName";

const EMAIL = "aleksander.brzeczyszczykiewicz@transport-publiczny.example.com";
const NAME = "Aleksander Maksymilian Brzęczyszczykiewicz";

describe("<AdminQuizOwnerName />", () => {
  describe("given a long name and a long e-mail", () => {
    it("keeps each to a line, whole in its tooltip", () => {
      renderWithI18n(
        <AdminQuizOwnerName account={{ name: NAME, email: EMAIL }} />,
      );

      for (const text of [NAME, EMAIL]) {
        expect(screen.getByText(text)).toHaveClass("truncate");
        expect(screen.getByText(text)).toHaveAttribute("title", text);
      }
    });
  });

  describe("given an account without a name", () => {
    it("shows the e-mail once", () => {
      renderWithI18n(
        <AdminQuizOwnerName account={{ name: undefined, email: EMAIL }} />,
      );

      expect(screen.getAllByText(EMAIL)).toHaveLength(1);
    });
  });

  describe("while the account is read", () => {
    it("says that it is an account", () => {
      renderWithI18n(<AdminQuizOwnerName />);

      expect(screen.getByText("Konto")).toBeVisible();
    });
  });
});
