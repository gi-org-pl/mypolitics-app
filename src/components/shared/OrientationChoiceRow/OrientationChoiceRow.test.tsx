import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";

import { OrientationChoiceRow } from "./OrientationChoiceRow";

describe("<OrientationChoiceRow />", () => {
  describe("when the row is pressed", () => {
    it("changes its control", () => {
      const onChange = vi.fn();

      render(
        <OrientationChoiceRow
          orientation={{ id: "a", name: "Wolny rynek" }}
          type="checkbox"
          isChecked
          onChange={onChange}
        />,
      );
      fireEvent.click(screen.getByText("Wolny rynek"));

      expect(onChange).toHaveBeenCalledTimes(1);
      expect(
        screen
          .getByRole("checkbox", { name: "Wolny rynek" })
          .getAttribute("aria-checked"),
      ).toBe("true");
    });
  });

  describe("in multi mode", () => {
    it("draws Athena's big checkbox, named by the row, with its check mark", () => {
      render(
        <OrientationChoiceRow
          orientation={{ id: "a", name: "Wolny rynek" }}
          type="checkbox"
          isChecked
          onChange={vi.fn()}
        />,
      );
      const checkbox = screen.getByRole("checkbox", { name: "Wolny rynek" });

      expect(checkbox.getAttribute("data-slot")).toBe("checkbox");
      expect(checkbox.className).toContain("size-5");
      expect(checkbox.querySelector("svg")).toBeTruthy();
    });

    it("toggles once when the box itself is pressed", () => {
      const onChange = vi.fn();

      render(
        <OrientationChoiceRow
          orientation={{ id: "a", name: "Wolny rynek" }}
          type="checkbox"
          isChecked={false}
          onChange={onChange}
        />,
      );
      fireEvent.click(screen.getByRole("checkbox", { name: "Wolny rynek" }));

      expect(onChange).toHaveBeenCalledTimes(1);
    });
  });

  describe("in single mode", () => {
    it("keeps the radio, and picks the checked one again when it is pressed", () => {
      const onChange = vi.fn();

      render(
        <OrientationChoiceRow
          orientation={{ id: "a", name: "Wolny rynek" }}
          type="radio"
          isChecked
          onChange={onChange}
        />,
      );
      fireEvent.click(screen.getByRole("radio", { name: "Wolny rynek" }));

      expect(onChange).toHaveBeenCalledTimes(1);
    });
  });

  describe("when it is ticked or unticked", () => {
    it("fades its background in 300 ms, and at once under reduced motion", () => {
      render(
        <OrientationChoiceRow
          orientation={{ id: "a", name: "Wolny rynek" }}
          type="checkbox"
          isChecked
          onChange={vi.fn()}
        />,
      );
      const row = screen.getByText("Wolny rynek").closest("label");

      expect(row?.className).toContain("bg-gi-ash");
      expect(row?.className).toContain("transition-colors");
      expect(row?.className).toContain("duration-300");
      expect(row?.className).toContain("motion-reduce:transition-none");
    });
  });

  describe("given a radio group name", () => {
    it("puts the radio in that group", () => {
      render(
        <OrientationChoiceRow
          orientation={{ id: "a", name: "Wolny rynek" }}
          type="radio"
          isChecked={false}
          onChange={vi.fn()}
          groupName="keep-start"
        />,
      );

      expect(
        screen.getByRole("radio", { name: "Wolny rynek" }).getAttribute("name"),
      ).toBe("keep-start");
    });
  });

  describe("given avatar keys", () => {
    it("draws the avatar in its mark", () => {
      render(
        <OrientationChoiceRow
          orientation={{
            id: "a",
            name: "Wolny rynek",
            avatar: { kind: "drawing", config: AVATAR_IDENTITIES[0].config },
          }}
          type="checkbox"
          isChecked={false}
          onChange={vi.fn()}
        />,
      );

      expect(
        within(screen.getByTestId("orientation-avatar")).getByTestId(
          "avatar-renderer",
        ),
      ).toBeTruthy();
    });
  });
});
