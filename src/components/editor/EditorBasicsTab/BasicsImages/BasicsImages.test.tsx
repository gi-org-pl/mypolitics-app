import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { Account } from "@/types/auth";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";

import { BasicsImages } from "./BasicsImages";

vi.mock("./BasicsImageUrlField/BasicsImageUrlField", () => ({
  BasicsImageUrlField: ({ field }: { field: { key: string } }) => (
    <span>{field.key}</span>
  ),
}));

const renderFor = (roles: Account["roles"]) =>
  renderWithSession(
    <BasicsImages />,
    createSessionValue({
      session: {
        status: "signed-in",
        account: createAuthAccount({ roles }),
      },
    }),
  );

describe("<BasicsImages />", () => {
  describe("given an admin", () => {
    it("shows the banner field, then the logo field, under Obrazy", () => {
      renderFor(["CREATOR", "ADMIN"]);

      expect(screen.getByRole("heading", { name: "Obrazy" })).toBeVisible();
      expect(
        screen.getAllByText(/^image\./).map((each) => each.textContent),
      ).toEqual(["image.banner", "image.logo"]);
    });
  });

  describe("given a creator who is not an admin", () => {
    it("shows nothing", () => {
      renderFor(["CREATOR"]);

      expect(screen.queryByText("Obrazy")).not.toBeInTheDocument();
      expect(screen.queryByText(/^image\./)).not.toBeInTheDocument();
    });
  });

  describe("given nobody signed in", () => {
    it("shows nothing", () => {
      renderWithSession(<BasicsImages />);

      expect(screen.queryByText("Obrazy")).not.toBeInTheDocument();
    });
  });
});
