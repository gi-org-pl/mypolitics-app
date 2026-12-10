import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RankedRow } from "@/components/results/RankedRow/RankedRow";
import { OrientationChip } from "@/components/shared/OrientationChip/OrientationChip";
import { SurveyCheckpointOptions } from "@/components/survey/SurveyCheckpointOptions/SurveyCheckpointOptions";
import { GLYPH_ADDRESS, PORTRAIT_ADDRESS } from "@/constants/image.fixtures";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { createSampleQuiz } from "@/utils/quiz-draft/sampleQuiz";
import { toAppSurvey } from "@/utils/quiz-draft/to-app/toAppSurvey";
import { OrientationAvatar } from "./OrientationAvatar";
import type { OrientationAvatarProps } from "./OrientationAvatar.types";

const AVATAR: OrientationAvatarProps = {
  color: "#9b59b6",
  imageUrl: "https://example.org/progressivism.svg",
};

const renderAvatar = (props: OrientationAvatarProps = AVATAR) =>
  render(<OrientationAvatar {...props} />);

const getAvatar = () => screen.getByTestId("orientation-avatar");
const queryImage = () => getAvatar().querySelector("img");

describe("<OrientationAvatar />", () => {
  describe("given a lazy avatar", () => {
    it("loads and decodes its image only near the window", () => {
      renderAvatar({ ...AVATAR, isLazy: true });

      expect(queryImage()).toHaveAttribute("loading", "lazy");
      expect(queryImage()).toHaveAttribute("decoding", "async");
    });
  });

  describe("given an avatar that is not lazy", () => {
    it("loads its image at once", () => {
      renderAvatar();

      expect(queryImage()).not.toHaveAttribute("loading");
      expect(queryImage()).not.toHaveAttribute("decoding");
    });
  });

  describe("given a colour and an image", () => {
    it("draws a disc in the colour, with the image on it as decoration", () => {
      renderAvatar();

      expect(getAvatar()).toHaveStyle({ "--avatar-color": "#9b59b6" });
      expect(getAvatar()).toHaveClass("bg-(--avatar-color)", "rounded-full");
      expect(queryImage()).toHaveAttribute("src", AVATAR.imageUrl);
      expect(queryImage()).toHaveAttribute("alt", "");
    });

    it("is small unless told otherwise", () => {
      renderAvatar();

      expect(getAvatar()).toHaveClass("size-6");
    });
  });

  describe("given the pill size", () => {
    it("is 28 px", () => {
      renderAvatar({ ...AVATAR, size: "pill" });

      expect(getAvatar()).toHaveClass("size-7");
    });
  });

  describe("given the large size", () => {
    it("is 40 px", () => {
      renderAvatar({ ...AVATAR, size: "large" });

      expect(getAvatar()).toHaveClass("size-10");
    });
  });

  describe("given the portrait size", () => {
    it("is 96 px", () => {
      renderAvatar({ ...AVATAR, size: "portrait" });

      expect(getAvatar()).toHaveClass("size-24");
    });
  });

  describe("given the hero size", () => {
    it("is 128 px, and 160 px from the tablet up", () => {
      renderAvatar({ ...AVATAR, size: "hero" });

      expect(getAvatar()).toHaveClass("size-32", "md:size-40");
    });
  });

  describe("given the card size", () => {
    it("is 36 px, and 44 px from the tablet up", () => {
      renderAvatar({ ...AVATAR, size: "card" });

      expect(getAvatar()).toHaveClass("size-9", "md:size-11");
    });
  });

  describe("given the thumbnail size", () => {
    it("is 44 px", () => {
      renderAvatar({ ...AVATAR, size: "thumbnail" });

      expect(getAvatar()).toHaveClass("size-11");
    });
  });

  describe("given the band size", () => {
    it("is 40 px, and 52 px from the tablet up", () => {
      renderAvatar({ ...AVATAR, size: "band" });

      expect(getAvatar()).toHaveClass("size-10", "md:size-13");
    });
  });

  describe("given the sample size", () => {
    it("is 72 px, and 88 px from the tablet up", () => {
      renderAvatar({ ...AVATAR, size: "sample" });

      expect(getAvatar()).toHaveClass("size-18", "md:size-22");
    });
  });

  describe("given the fill size", () => {
    it("is as large as its box", () => {
      renderAvatar({ ...AVATAR, size: "fill" });

      expect(getAvatar()).toHaveClass("size-full");
    });
  });

  describe("given the regular size", () => {
    it("draws a 32 px disc", () => {
      renderAvatar({ ...AVATAR, size: "regular" });

      expect(getAvatar()).toHaveClass("size-8");
      expect(getAvatar()).not.toHaveClass("size-6");
    });
  });

  describe("given no colour, or one that is not a colour", () => {
    it.each([undefined, "url(javascript:alert(1))"])(
      "draws the grey disc of a bar: %s",
      (color) => {
        renderAvatar({ ...AVATAR, color });

        expect(getAvatar()).toHaveClass("bg-gi-dark-gray");
        expect(getAvatar()).not.toHaveAttribute("style");
      },
    );
  });

  describe("given no image", () => {
    it("draws the disc alone", () => {
      renderAvatar({ color: AVATAR.color });

      expect(queryImage()).not.toBeInTheDocument();
    });
  });

  describe("when the image fails to load", () => {
    it("leaves the disc alone", () => {
      renderAvatar();

      fireEvent.error(queryImage() as HTMLImageElement);

      expect(queryImage()).not.toBeInTheDocument();
      expect(getAvatar()).toHaveStyle({ "--avatar-color": "#9b59b6" });
    });
  });
});

describe("<OrientationAvatar />", () => {
  describe("given an image that is a glyph", () => {
    it("draws it whole on the disc, at its own size", () => {
      renderAvatar({ imageUrl: GLYPH_ADDRESS });

      expect(queryImage()).toHaveClass("object-scale-down");
      expect(queryImage()).not.toHaveClass("object-cover");
    });
  });

  describe("given an image that is a picture", () => {
    it("lets it cover the disc", () => {
      renderAvatar({ imageUrl: PORTRAIT_ADDRESS });

      expect(queryImage()).toHaveClass("object-cover");
      expect(queryImage()).not.toHaveClass("object-scale-down");
    });
  });
});

describe("<OrientationAvatar />", () => {
  describe("given an emoji avatar", () => {
    it("draws the emoji on the orientation colour, in place of the image", () => {
      renderAvatar({
        ...AVATAR,
        avatar: { kind: "emoji", emoji: "\u{1f6b2}" },
        size: "regular",
      });

      expect(screen.getByTestId("avatar-renderer")).toHaveTextContent(
        "\u{1f6b2}",
      );
      expect(screen.getByTestId("avatar-renderer")).toHaveStyle({
        "--avatar-disc": "#9b59b6",
      });
      expect(queryImage()).toBeNull();
    });
  });

  describe("given avatar keys", () => {
    it("draws the avatar at the mark's size, in place of the image", async () => {
      renderAvatar({
        ...AVATAR,
        avatar: {
          kind: "drawing" as const,
          config: AVATAR_IDENTITIES[0].config,
        },
        size: "large",
      });

      expect(getAvatar()).toHaveClass("size-10");
      expect(screen.getByTestId("avatar-renderer")).toHaveClass("size-full");
      expect(screen.getByTestId("avatar-renderer")).toHaveStyle({
        "--avatar-disc": "#9b59b6",
      });
      await waitFor(() =>
        expect(queryImage()?.getAttribute("src")).toMatch(
          /^data:image\/svg\+xml,/,
        ),
      );
    });
  });
});

describe("OrientationAvatarAdoption", () => {
  // The sample quiz made in the editor, mapped for the app: its orientations
  // carry the avatar keys of style 05.
  const [first] = toAppSurvey(createSampleQuiz(), "pl").orientations;

  it("Results, checkpoints and chips show avatars of a mapped draft", () => {
    expect(first.avatar).toMatchObject({
      kind: "drawing",
      config: { style: "05" },
    });

    const { unmount: unmountRow } = render(
      <RankedRow entry={{ orientation: first }} hasBar={false} />,
    );

    expect(screen.getByTestId("avatar-renderer")).toBeTruthy();
    unmountRow();

    const { unmount: unmountCheckpoint } = render(
      <SurveyCheckpointOptions
        label="Kto jest Ci najbliższy?"
        options={[first]}
        onSelect={vi.fn()}
      />,
    );

    expect(screen.getByTestId("avatar-renderer")).toBeTruthy();
    unmountCheckpoint();

    render(
      <OrientationChip
        name={first.name}
        color={first.color}
        avatar={first.avatar}
      />,
    );

    expect(screen.getByTestId("avatar-renderer")).toBeTruthy();
  });

  it("Stories for keys, link and unknown value", () => {
    renderAvatar({ color: AVATAR.color, imageUrl: "not a link" });

    fireEvent.error(queryImage() as HTMLImageElement);

    expect(queryImage()).not.toBeInTheDocument();
    expect(screen.queryByTestId("avatar-renderer")).not.toBeInTheDocument();
  });
});
