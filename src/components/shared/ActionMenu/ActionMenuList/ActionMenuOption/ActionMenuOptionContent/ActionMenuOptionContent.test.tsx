import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ActionMenuOptionContent } from "./ActionMenuOptionContent";

const ITEM = { key: "2", icon: "/clock.svg", label: "Wersja 2" };

describe("<ActionMenuOptionContent />", () => {
  describe("given an item with its name alone", () => {
    it("shows the icon and the name", () => {
      const { container } = render(<ActionMenuOptionContent item={ITEM} />);

      expect(screen.getByText("Wersja 2")).toBeInTheDocument();
      expect(container.querySelectorAll("[aria-hidden=true]")).toHaveLength(1);
    });
  });

  describe("given the current item with a second line", () => {
    it("shows the line and a tick", () => {
      const { container } = render(
        <ActionMenuOptionContent
          item={{ ...ITEM, detail: "27.12.2026", isCurrent: true }}
        />,
      );

      expect(screen.getByText("27.12.2026")).toBeInTheDocument();
      expect(container.querySelectorAll("[aria-hidden=true]")).toHaveLength(2);
    });
  });
});
