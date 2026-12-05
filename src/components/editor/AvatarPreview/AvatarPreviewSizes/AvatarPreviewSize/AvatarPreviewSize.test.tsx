import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";

import { AvatarPreviewSize } from "./AvatarPreviewSize";

describe("<AvatarPreviewSize />", () => {
  describe("given a size", () => {
    it("draws the avatar at that size, over the size in px", () => {
      const { config, disc } = AVATAR_IDENTITIES[0];

      render(<AvatarPreviewSize config={config} color={disc} size={48} />);

      expect(screen.getByTestId("avatar-renderer")).toHaveClass("size-12");
      expect(screen.getByText("48")).toBeTruthy();
    });
  });
});
