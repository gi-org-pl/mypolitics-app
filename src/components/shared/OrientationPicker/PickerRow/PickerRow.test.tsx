import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { PickerRow } from "./PickerRow";

describe("<PickerRow />", () => {
  describe("when the row is pressed", () => {
    it("changes its control", () => {
      const onChange = vi.fn();

      render(
        <PickerRow
          orientation={{ id: "a", name: "Wolny rynek" }}
          type="checkbox"
          isChecked
          onChange={onChange}
        />,
      );
      fireEvent.click(screen.getByText("Wolny rynek"));

      expect(onChange).toHaveBeenCalledTimes(1);
      expect((screen.getByRole("checkbox") as HTMLInputElement).checked).toBe(
        true,
      );
    });
  });

  describe("given avatar keys", () => {
    it("draws the avatar in its mark", () => {
      render(
        <PickerRow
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
