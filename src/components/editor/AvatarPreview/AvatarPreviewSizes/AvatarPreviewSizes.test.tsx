import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";

import { AvatarPreviewSizes } from "./AvatarPreviewSizes";

describe("<AvatarPreviewSizes />", () => {
  describe("given an avatar", () => {
    it("draws it at 96, 48 and 32 px, each over its size", () => {
      const { config, disc } = AVATAR_IDENTITIES[1];

      render(
        <AvatarPreviewSizes
          look={{ avatar: { kind: "drawing", config } }}
          color={disc}
        />,
      );

      expect(
        screen
          .getAllByTestId("orientation-avatar")
          .map((avatar) =>
            ["size-24", "size-12", "size-8"].find((size) =>
              avatar.parentElement?.className.includes(size),
            ),
          ),
      ).toEqual(["size-24", "size-12", "size-8"]);
      expect(
        screen.getAllByText(/^\d+$/).map(({ textContent }) => textContent),
      ).toEqual(["96", "48", "32"]);
    });
  });
});
