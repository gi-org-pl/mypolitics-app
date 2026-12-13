import { describe, expect, it } from "vitest";

import { AVATAR_BADGE_RADIUS } from "@/constants/avatar/avatarDrawing";
import { ORIENTATION_ICON_FILL } from "@/constants/orientation-icon/orientationIcons";

import { drawAvatarBadge } from "./drawAvatarBadge";
import { drawAvatarSymbol } from "./drawAvatarSymbol";

describe("drawAvatarBadge()", () => {
  describe("given the disc colour and a symbol", () => {
    it("draws a circle in the disc colour tangent to the disc at 45 degrees, ringed in white, with the symbol's icon as the app draws an icon", () => {
      expect(drawAvatarBadge("#2a9d8f", "fa-bicycle", "disc")).toBe(
        '<g clip-path="url(#disc)"><circle cx="22.15" cy="22.15" r="8.4" fill="#FFFFFF"/><circle cx="22.15" cy="22.15" r="7.3" fill="#2a9d8f"/></g>' +
          drawAvatarSymbol(
            "fa-bicycle",
            22.15,
            AVATAR_BADGE_RADIUS * 2 * ORIENTATION_ICON_FILL,
            "#2a9d8f",
          ),
      );
    });
  });
});
