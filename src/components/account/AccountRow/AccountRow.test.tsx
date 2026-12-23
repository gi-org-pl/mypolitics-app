import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AccountRow } from "./AccountRow";

describe("<AccountRow />", () => {
  describe("given a label, a value and a control", () => {
    it("shows them in this order", () => {
      render(
        <AccountRow
          icon="/mail.svg"
          label="E-mail"
          labelId="row-label"
          value="ala.nowak@example.com"
          action={<button type="button">Zmień</button>}
        />,
      );

      const label = screen.getByText("E-mail");
      expect(label).toHaveAttribute("id", "row-label");
      expect(screen.getByText("ala.nowak@example.com")).toBeVisible();
      expect(
        label.compareDocumentPosition(
          screen.getByRole("button", { name: "Zmień" }),
        ) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });
  });

  describe("given the address of an icon", () => {
    it("draws it as a mask in the hidden tile", () => {
      const { container } = render(
        <AccountRow icon="/mail.svg" label="E-mail" />,
      );

      const icon = container.querySelector<HTMLElement>(
        '[aria-hidden="true"] > :first-child',
      );
      expect(icon?.style.maskImage).toBe('url("/mail.svg")');
    });
  });

  describe("given a picture as the icon", () => {
    it("puts it in the tile as it is", () => {
      render(
        <AccountRow
          icon={<img src="/flag.svg" alt="" data-testid="flag" />}
          label="Język"
        />,
      );

      expect(screen.getByTestId("flag").parentElement).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });

  describe("given no value", () => {
    it("shows the label alone", () => {
      const { container } = render(<AccountRow icon="/a.svg" label="Język" />);

      expect(container.querySelectorAll(".font-bold")).toHaveLength(0);
    });
  });

  describe("given content under the row", () => {
    it("shows it", () => {
      render(
        <AccountRow icon="/a.svg" label="Imię">
          <p>Pole</p>
        </AccountRow>,
      );

      expect(screen.getByText("Pole")).toBeVisible();
    });
  });
});
