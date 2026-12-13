import type { Meta, StoryObj } from "@storybook/react-vite";

import personAvatar from "@/assets/icons/person-avatar.svg";
import { ORIENTATION_PALETTE } from "@/constants/color";
import { GLYPHS } from "@/constants/image.fixtures";
import {
  ORIENTATION_ICONS,
  type OrientationIconId,
} from "@/constants/orientation-icon/orientationIcons";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { readAvatarString } from "@/utils/avatar/string/readAvatarString";
import { DEFAULT_ORIENTATION_ICON } from "@/utils/orientation-icon/getNameIcon";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";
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

export const Card: Story = {
  args: { size: "card" },
};

export const Thumbnail: Story = {
  args: { size: "thumbnail" },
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

// An orientation of a quiz from the API with an avatar string, drawn from
// it over the image: here strings the old quizzes got in place of their
// icons (#542), on the colours they got (#550).
const fromAvatarString = (text: string) =>
  readAvatarString(text, DEFAULT_ORIENTATION_ICON);

// A symbol: the torch, as liberalism of wyborczy-2023 has it.
export const AvatarStringSymbol: Story = {
  args: {
    avatar: fromAvatarString("1;3;1:20"),
    color: "#ffdf00",
    size: "large",
  },
};

// A symbol of the set: the bow tie, on palette colour 35.
export const AvatarStringFlag: Story = {
  args: {
    avatar: fromAvatarString("1;3;1:11"),
    color: ORIENTATION_PALETTE[34],
    size: "large",
  },
};

// A person: the first type of man of test-meskosci, on palette colour 13.
export const AvatarStringPerson: Story = {
  args: {
    avatar: fromAvatarString("1;2;3:7;4:3;9:0;10:2;12:6;14:1;15:4;17:10"),
    color: ORIENTATION_PALETTE[12],
    size: "large",
  },
};

// An icon of the app's set (#775): the quizzes that are not official give its
// id as the image of an ideology, and it is drawn as the identity quiz draws
// its own icons - a white glyph, 19 px high, on the orientation's colour.
const iconUrl = (id: OrientationIconId) => toOrientationIconUrl(id);

export const Icon: Story = {
  args: {
    imageUrl: iconUrl("fa-arrow-trend-up"),
    color: ORIENTATION_PALETTE[21],
  },
};

export const IconRegular: Story = {
  args: {
    imageUrl: iconUrl("mp-hammer-sickle"),
    color: ORIENTATION_PALETTE[13],
    size: "regular",
  },
};

export const IconLarge: Story = {
  args: {
    imageUrl: iconUrl("mp-tanit"),
    color: ORIENTATION_PALETTE[36],
    size: "large",
  },
};

// The same idea in the identity quiz (its own glyph, left) and in the set
// (right), at every size: the two must not be told apart.
export const IconBesideTheIdentityQuiz: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {(["small", "pill", "regular", "card", "large"] as const).map((size) => (
        <div key={size} className="flex items-center gap-3">
          <OrientationAvatar
            imageUrl={GLYPHS.progressivism}
            color={ORIENTATION_PALETTE[21]}
            size={size}
          />
          <OrientationAvatar
            imageUrl={iconUrl("fa-arrow-trend-up")}
            color={ORIENTATION_PALETTE[21]}
            size={size}
          />
        </div>
      ))}
    </div>
  ),
};

// Every icon of the set, by id, each on a colour of the palette in turn: the
// Font Awesome ones first, then the app's own ("mp-").
export const IconSet: Story = {
  render: () => (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-3">
      {(Object.keys(ORIENTATION_ICONS) as OrientationIconId[]).map(
        (id, index) => (
          <li key={id} className="flex items-center gap-2 text-xs">
            <OrientationAvatar
              imageUrl={iconUrl(id)}
              color={ORIENTATION_PALETTE[index % ORIENTATION_PALETTE.length]}
              size="regular"
            />
            {id}
          </li>
        ),
      )}
    </ul>
  ),
};
