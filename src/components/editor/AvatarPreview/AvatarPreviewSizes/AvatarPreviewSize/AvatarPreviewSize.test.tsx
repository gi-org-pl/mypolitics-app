import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";

import { AvatarPreviewSize } from "./AvatarPreviewSize";

describe("<AvatarPreviewSize />", () => {
  describe("given a size", () => {
    it("draws the avatar at that size, over the size in px", () => {
      const { config, disc } = AVATAR_IDENTITIES[0];

      render(
        <AvatarPreviewSize
          look={{ avatar: { kind: "drawing", config } }}
          color={disc}
          size={48}
        />,
      );

      expect(
        screen.getByTestId("orientation-avatar").parentElement,
      ).toHaveClass("size-12");
      expect(screen.getByText("48")).toBeTruthy();
    });
  });

  describe("given an icon", () => {
    it("draws it on the disc of the orientation's colour", () => {
      render(
        <AvatarPreviewSize
          look={{ imageUrl: "data:image/svg+xml,%3Csvg/%3E" }}
          color="#4c75b2"
          size={32}
        />,
      );

      expect(screen.getByTestId("orientation-avatar")).toHaveClass("size-full");
      expect(
        screen.getByTestId("orientation-avatar").querySelector("img"),
      ).toHaveAttribute("src", "data:image/svg+xml,%3Csvg/%3E");
    });
  });
});
