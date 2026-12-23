import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PersonKind } from "@/types/comparison";

import { PersonAvatar } from "./PersonAvatar";
import type { PersonAvatarProps } from "./PersonAvatar.types";

// The tint of the first friend: emerald-400.
const COMPARISON_TEST_TINT = "oklch(76.5% 0.177 163.223)";

const taker: PersonAvatarProps["person"] = {
  kind: PersonKind.Taker,
  name: "Ty",
};
const friend: PersonAvatarProps["person"] = {
  kind: PersonKind.Friend,
  name: "Znajomy A",
  color: COMPARISON_TEST_TINT,
};
const orientation: PersonAvatarProps["person"] = {
  kind: PersonKind.Orientation,
  name: "Liberał",
  color: "#9b59b6",
  imageUrl: "https://example.org/liberal.svg",
};

const renderAvatar = (props: PersonAvatarProps) =>
  render(<PersonAvatar {...props} />);

const getAvatar = () => screen.getByTestId("person-avatar");

describe("<PersonAvatar />", () => {
  describe("given the taker", () => {
    it("draws the filled primary disc with the white glyph, read out by the name", () => {
      renderAvatar({ person: taker });

      expect(screen.getByRole("img", { name: "Ty" })).toBe(getAvatar());
      expect(getAvatar()).toHaveClass("bg-gi-primary", "text-white");
      expect(getAvatar().querySelector("img")).toBeNull();
    });

    it("ignores a colour given to the taker", () => {
      renderAvatar({ person: { ...taker, color: COMPARISON_TEST_TINT } });

      expect(getAvatar()).not.toHaveAttribute("style");
    });
  });

  describe("given a friend", () => {
    it("draws the person glyph on the friend's tint", () => {
      renderAvatar({ person: friend });

      expect(screen.getByRole("img", { name: "Znajomy A" })).toBeVisible();
      expect(getAvatar()).toHaveClass("bg-(--person-color)", "text-gi-primary");
      expect(getAvatar()).toHaveStyle({
        "--person-color": COMPARISON_TEST_TINT,
      });
    });

    it("draws the grey disc of a bar without a tint, or with one that is not a colour", () => {
      renderAvatar({
        person: { ...friend, color: "url(javascript:alert(1))" },
      });

      expect(getAvatar()).toHaveClass("bg-gi-dark-gray");
      expect(getAvatar()).not.toHaveAttribute("style");
    });
  });

  describe("given an orientation", () => {
    it("draws its image on its colour, as decoration", () => {
      renderAvatar({ person: orientation });

      const image = getAvatar().querySelector("img");

      expect(screen.getByRole("img", { name: "Liberał" })).toBe(getAvatar());
      expect(image).toHaveAttribute("src", orientation.imageUrl);
      expect(image).toHaveAttribute("alt", "");
    });

    it("draws its avatar in place of its image", () => {
      renderAvatar({
        person: { ...orientation, avatar: { kind: "emoji", emoji: "🗽" } },
      });

      expect(screen.getByRole("img", { name: "Liberał" })).toBe(getAvatar());
      expect(screen.getByTestId("avatar-renderer")).toHaveTextContent("🗽");
      expect(getAvatar().querySelector("img")).toBeNull();
    });

    it("leaves the disc alone when the image fails to load", () => {
      renderAvatar({ person: orientation });

      fireEvent.error(getAvatar().querySelector("img") as HTMLImageElement);

      expect(getAvatar().querySelector("img")).toBeNull();
    });

    it("leaves the disc alone without an image", () => {
      renderAvatar({ person: { ...orientation, imageUrl: undefined } });

      expect(getAvatar().querySelector("img")).toBeNull();
      expect(getAvatar()).toBeEmptyDOMElement();
    });
  });

  describe("given a size", () => {
    it("is 48 px unless told otherwise", () => {
      renderAvatar({ person: friend });

      expect(getAvatar()).toHaveClass("size-12");
    });

    it.each([
      ["tiny", "size-5"],
      ["list", "size-6"],
      ["marker", "size-7"],
      ["name", "size-8"],
      ["small", "size-10"],
      ["regular", "size-12"],
    ] as const)("draws the %s size as %s", (size, className) => {
      renderAvatar({ person: friend, size });

      expect(getAvatar()).toHaveClass(className);
    });
  });
});
