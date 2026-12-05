import type { Meta, StoryObj } from "@storybook/react-vite";

import personAvatar from "@/assets/icons/person-avatar.svg";
import { AVATAR_DEFAULT_SYMBOL } from "@/constants/avatar/avatarSymbols";
import { GLYPHS } from "@/constants/image.fixtures";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { readAvatarString } from "@/utils/avatar/string/readAvatarString";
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

// Orientations of a quiz from the API, each with its name, its colour and
// its avatar string, drawn the way a list draws them.
const AvatarStrings = ({
  orientations,
}: {
  orientations: readonly (readonly [string, string, string])[];
}) => (
  <ul className="flex flex-wrap gap-4">
    {orientations.map(([name, text, color]) => {
      const avatar = readAvatarString(text, AVATAR_DEFAULT_SYMBOL);

      return (
        <li key={name} className="flex w-24 flex-col items-center gap-1">
          <OrientationAvatar
            imageUrl={glyphUrl}
            color={color}
            avatar={avatar}
            size="regular"
          />
          <span className="text-center text-xs">{name}</span>
        </li>
      );
    })}
  </ul>
);

// Symbols from avatar strings, as the old quizzes have them in place of
// their icons (#542): ideologies of 2137values and of the philosophical quiz.
export const AvatarStringSymbols: Story = {
  render: () => (
    <AvatarStrings
      orientations={[
        ["Wolność", "1;3;1:20", "#ffdf00"],
        ["Bezpieczeństwo", "1;3;1:27", "#014598"],
        ["Regulacjonizm", "1;3;1:22", "#d72400"],
        ["Socjalizm", "1;3;1:19", "#d72400"],
        ["Kapitalizm", "1;3;1:35", "#00dc7b"],
        ["Spirytyzm", "1;3;1:32", "#e91e63"],
        ["Egoizm", "1;3;1:30", "#9c27b0"],
        ["Altruizm", "1;3;1:7", "#ffc107"],
      ]}
    />
  ),
};

// People from avatar strings: the six types of man of the masculinity quiz,
// on the grey the old site's parties get when they have no colour.
export const AvatarStringPeople: Story = {
  render: () => (
    <AvatarStrings
      orientations={[
        ["Simp", "1;2;3:7;4:3;9:0;10:2;12:6;14:1;15:4;17:10", "#757575"],
        ["Mizogin", "1;2;3:42;4:2;5:1;6:5;12:7;13:3;15:6;17:14", "#757575"],
        ["Galant", "1;2;3:11;6:2;9:4;12:7;14:3;15:5;17:12", "#757575"],
        ["Dres", "1;2;3:19;4:2;5:1;6:4;15:6;17:13", "#757575"],
        ["Spermiarz", "1;2;3:31;4:4;6:3;9:5;12:4;14:4;15:6;17:19", "#757575"],
        ["Luzak", "1;2;3:34;6:7;9:3;12:13;15:2;17:5", "#757575"],
      ]}
    />
  ),
};

// Symbols in place of the ideology flags of the 600-question quiz, on the
// same grey.
export const AvatarStringFlags: Story = {
  render: () => (
    <AvatarStrings
      orientations={[
        ["Minarchizm", "1;3;1:20", "#757575"],
        ["Korwinizm", "1;3;1:11", "#757575"],
        ["Marksizm", "1;3;1:21", "#757575"],
        ["Anarchoprymitywizm", "1;3;1:25", "#757575"],
        ["Anarchokomunizm", "1;3;1:43", "#757575"],
        ["Anarchizm egoistyczny", "1;3;1:30", "#757575"],
      ]}
    />
  ),
};
