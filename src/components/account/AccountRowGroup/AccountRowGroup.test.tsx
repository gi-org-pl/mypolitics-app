import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AccountRowGroup } from "./AccountRowGroup";

describe("<AccountRowGroup />", () => {
  describe("given a title and rows", () => {
    it("is a section headed by the title, with the rows in it", () => {
      render(
        <AccountRowGroup title="Logowanie">
          <p>Pierwszy</p>
          <p>Drugi</p>
        </AccountRowGroup>,
      );

      const heading = screen.getByRole("heading", {
        level: 2,
        name: "Logowanie",
      });
      const section = heading.closest("section");

      expect(section).not.toBeNull();
      expect(within(section as HTMLElement).getByText("Drugi")).toBeVisible();
    });
  });
});
