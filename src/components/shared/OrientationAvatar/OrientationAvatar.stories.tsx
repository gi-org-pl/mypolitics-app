import type { Meta, StoryObj } from "@storybook/react-vite";

import personAvatar from "@/assets/icons/person-avatar.svg";
import { GLYPHS } from "@/constants/image.fixtures";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { OrientationAvatar } from "./OrientationAvatar";

const glyphUrl = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white"><path d="M6 15l4-4 3 3 5-6v3h1V7h-4v1h2l-4 5-3-3-5 5z"/></svg>',
)}`;

const meta = {
  title: "Shared/OrientationAvatar",
  component: OrientationAvatar,
  args: {
    color: "#9b59b6",
    imageUrl: glyphUrl,
  },
} satisfies Meta<typeof OrientationAvatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Small: Story = {};

export const Pill: Story = {
  args: { size: "pill" },
};

export const Regular: Story = {
  args: { size: "regular" },
};

export const NoImage: Story = {
  args: { imageUrl: undefined },
};

// The grey disc of a bar.
export const NoColour: Story = {
  args: { color: undefined },
};

// A person: the default avatar covers the disc.
export const Person: Story = {
  args: { color: undefined, imageUrl: personAvatar, size: "regular" },
};

// The widest icon of a quiz in use, 21 by 19 px: drawn whole on the small
// disc and on the regular one.
export const GlyphOfAQuiz: Story = {
  args: { imageUrl: GLYPHS.widest },
};

export const GlyphOfAQuizRegular: Story = {
  args: { imageUrl: GLYPHS.widest, size: "regular" },
};

export const Large: Story = {
  args: { size: "large" },
};

// Avatar keys of a quiz made in the editor: the avatar is drawn, the image
// is not.
export const AvatarKeys: Story = {
  args: {
    avatar: { kind: "drawing" as const, config: AVATAR_IDENTITIES[0].config },
    color: AVATAR_IDENTITIES[0].disc,
    size: "large",
  },
};

// An emoji avatar (from the API's avatar string or the editor): the emoji
// on the orientation colour, in place of the image.
export const AvatarEmoji: Story = {
  args: {
    avatar: { kind: "emoji", emoji: "\u{1f6b2}" },
    color: AVATAR_IDENTITIES[2].disc,
    size: "large",
  },
};

export const AvatarKeysEmblem: Story = {
  args: {
    avatar: {
      kind: "drawing",
      config: { ...AVATAR_IDENTITIES[2].config, style: "05" },
    },
    color: AVATAR_IDENTITIES[2].disc,
    size: "regular",
  },
};

// No avatar keys, a linked image (an imported official quiz).
export const LinkedImage: Story = {
  args: { imageUrl: personAvatar, size: "large" },
};

// No avatar keys and a value that is no image: the disc alone.
export const Fallback: Story = {
  args: { imageUrl: "not-an-image", size: "large" },
};
