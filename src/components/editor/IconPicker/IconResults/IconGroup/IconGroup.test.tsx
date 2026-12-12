import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { IconGroup } from "./IconGroup";

describe("<IconGroup />", () => {
  describe("given a group's icons", () => {
    it("shows them under the group's name", () => {
      renderWithI18n(
        <IconGroup
          label="Natura i klimat"
          icons={["fa-leaf", "fa-tree"]}
          usedIcons={[]}
          onChoose={vi.fn()}
        />,
      );

      const group = screen.getByRole("group", { name: "Natura i klimat" });

      expect(group).toHaveTextContent("Natura i klimat");
      expect(screen.getAllByRole("button")).toHaveLength(2);
    });
  });
});
