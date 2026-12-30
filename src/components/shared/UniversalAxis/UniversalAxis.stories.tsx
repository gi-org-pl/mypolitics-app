import type { Meta, StoryObj } from "@storybook/react-vite";
import { GLYPHS } from "@/constants/image.fixtures";
import type { Orientation } from "@/types/orientation";
import { UniversalAxis } from "./UniversalAxis";

const createAvatarUrl = (color: string): string =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="${color}"/><rect x="8.5" y="8.5" width="15" height="15" fill="none" stroke="white"/><path d="M8.5 8.5l15 15M23.5 8.5l-15 15" stroke="white"/></svg>`,
  )}`;

const liberalism: Orientation = {
  id: "liberalism",
  type: "ideology",
  name: "Orientation A",
  imageUrl: createAvatarUrl("#59b6a6"),
  color: "#59b6a6",
};

const conservatism: Orientation = {
  id: "conservatism",
  type: "ideology",
  name: "Orientation B",
  imageUrl: createAvatarUrl("#bc831a"),
  color: "#bc831a",
};

const socialism: Orientation = {
  id: "socialism",
  type: "ideology",
  name: "Orientation Name",
  imageUrl: createAvatarUrl("#d5213d"),
  color: "#d5213d",
};

// A friend as the app draws them: a person in the first tint of a
// comparison, with the default avatar the axis does not show.
const friend: Orientation = {
  id: "friend",
  type: "person",
  name: "Ania",
  imageUrl: createAvatarUrl("#004554"),
  color: "oklch(76.5% 0.177 163.223)",
};

const meta = {
  title: "Shared/UniversalAxis",
  component: UniversalAxis,
  decorators: [
    (Story) => (
      <div className="w-[288px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UniversalAxis>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: {
    marker: false,
  },
};

export const OneSidedSmallValue: Story = {
  args: {
    start: { orientation: socialism, value: 5 },
    marker: false,
  },
};

// A bar so short, as in a module on a phone, that the fill has no room for
// its number.
export const OneSidedShortBar: Story = {
  args: {
    start: { orientation: socialism, value: 17 },
    marker: false,
  },
  decorators: [
    (Story) => (
      <div className="w-52">
        <Story />
      </div>
    ),
  ],
};

export const OneSidedNoValue: Story = {
  args: {
    start: { orientation: socialism },
    marker: false,
  },
};

export const OneSided: Story = {
  args: {
    start: { orientation: socialism, value: 25 },
  },
};

export const OneSidedWithLabel: Story = {
  args: {
    start: { orientation: socialism, value: 25 },
    showLabels: true,
  },
};

export const OneSidedFromEnd: Story = {
  args: {
    end: { orientation: conservatism, value: 25 },
    showLabels: true,
  },
};

export const ComparisonAhead: Story = {
  args: {
    start: { orientation: socialism, value: 25 },
    comparison: { orientation: friend, value: 77 },
    marker: false,
  },
};

// An orientation as the other side: its image on its colour.
export const ComparisonOrientation: Story = {
  args: {
    start: { orientation: socialism, value: 25 },
    comparison: { orientation: conservatism, value: 77 },
    marker: false,
  },
};

export const ComparisonBehind: Story = {
  args: {
    start: { orientation: socialism, value: 25 },
    comparison: { orientation: friend, value: 3 },
    marker: false,
  },
};

export const ComparisonBehindClearOfValue: Story = {
  args: {
    start: { orientation: socialism, value: 80 },
    comparison: { orientation: friend, value: 45 },
    marker: false,
  },
};

export const ComparisonAtTheClearance: Story = {
  args: {
    start: { orientation: socialism, value: 100 },
    comparison: { orientation: friend, value: 26 },
    marker: false,
  },
};

export const ComparisonSmallValue: Story = {
  args: {
    start: { orientation: socialism, value: 5 },
    comparison: { orientation: friend, value: 60 },
    marker: false,
  },
};

export const ComparisonValueAtTheFitThreshold: Story = {
  args: {
    start: { orientation: socialism, value: 16 },
    comparison: { orientation: friend, value: 60 },
    marker: false,
  },
};

export const ComparisonFromEnd: Story = {
  args: {
    end: { orientation: conservatism, value: 60 },
    comparison: { orientation: friend, value: 30 },
    marker: false,
  },
};

export const ComparisonOnly: Story = {
  args: {
    comparison: { orientation: friend, value: 60 },
    marker: false,
  },
};

export const ComparisonTakerNoValue: Story = {
  args: {
    start: { orientation: socialism },
    comparison: { orientation: friend, value: 60 },
    marker: false,
  },
};

export const DoubleSidedEmpty: Story = {
  args: {
    start: { orientation: liberalism, value: 0 },
    end: { orientation: conservatism, value: 0 },
    marker: false,
  },
};

export const DoubleSidedOneNoValue: Story = {
  args: {
    start: { orientation: liberalism, value: 69 },
    end: { orientation: conservatism },
    marker: false,
  },
};

export const DoubleSidedBothNoValue: Story = {
  args: {
    start: { orientation: liberalism },
    end: { orientation: conservatism },
    marker: false,
  },
};

export const DoubleSided: Story = {
  args: {
    start: { orientation: liberalism, value: 69 },
    end: { orientation: conservatism, value: 31 },
    marker: false,
  },
};

export const DoubleSidedSmallSide: Story = {
  args: {
    start: { orientation: liberalism, value: 88 },
    end: { orientation: conservatism, value: 12 },
    marker: false,
  },
};

// The sides' own percents are 30 and 10: they share the whole bar.
export const DoubleSidedProportional: Story = {
  args: {
    start: { orientation: liberalism, value: 30 },
    end: { orientation: conservatism, value: 10 },
    showLabels: true,
  },
};

// The same percents, each on its own: what is left stays empty.
export const DoubleSidedSeparate: Story = {
  args: { ...DoubleSidedProportional.args, scale: "separate" },
};

export const DoubleSidedWithLabels: Story = {
  args: {
    start: { orientation: liberalism, value: 69 },
    end: { orientation: conservatism, value: 31 },
    showLabels: true,
  },
};

export const DoubleSidedOneNoValueWithLabels: Story = {
  args: {
    start: { orientation: liberalism, value: 69 },
    end: { orientation: conservatism },
    showLabels: true,
  },
};

export const DoubleSidedComparison: Story = {
  args: {
    start: { orientation: liberalism, value: 69 },
    end: { orientation: conservatism, value: 31 },
    comparison: { orientation: friend, value: 90, endValue: 10 },
    marker: false,
    showLabels: true,
  },
};

export const DoubleSidedComparisonBothValues: Story = {
  args: {
    start: { orientation: liberalism, value: 69 },
    end: { orientation: conservatism, value: 31 },
    comparison: { orientation: friend, value: 50, endValue: 50 },
    marker: false,
    showLabels: true,
  },
};

export const DoubleSidedComparisonNearStart: Story = {
  args: {
    start: { orientation: liberalism, value: 69 },
    end: { orientation: conservatism, value: 31 },
    comparison: { orientation: friend, value: 10, endValue: 90 },
    marker: false,
    showLabels: true,
  },
};

export const CustomMarker: Story = {
  args: {
    start: { orientation: socialism, value: 25 },
    marker: 75,
  },
};

export const NoMarker: Story = {
  args: {
    start: { orientation: socialism, value: 25 },
    marker: false,
  },
};

export const LongNames: Story = {
  args: {
    start: {
      orientation: {
        ...liberalism,
        name: "Liberalizm gospodarczy i światopoglądowy w wydaniu bardzo długim",
      },
      value: 55,
    },
    end: {
      orientation: {
        ...conservatism,
        name: "Konserwatyzm narodowy z bardzo długą nazwą autorską",
      },
      value: 45,
    },
    showLabels: true,
  },
};

export const NoImage: Story = {
  args: {
    start: {
      orientation: { ...liberalism, imageUrl: undefined },
      value: 69,
    },
    end: {
      orientation: { ...conservatism, imageUrl: undefined },
      value: 31,
    },
  },
};

export const NoColor: Story = {
  args: {
    start: {
      orientation: { ...socialism, imageUrl: undefined, color: undefined },
      value: 40,
    },
    comparison: {
      orientation: { ...friend, imageUrl: undefined, color: undefined },
      value: 70,
    },
  },
};

export const LightColor: Story = {
  args: {
    start: {
      orientation: { ...liberalism, imageUrl: undefined, color: "#fff176" },
      value: 62,
    },
    end: {
      orientation: { ...conservatism, imageUrl: undefined, color: "#ecf0f2" },
      value: 38,
    },
  },
};

export const LightColorSmallValue: Story = {
  args: {
    start: {
      orientation: { ...socialism, imageUrl: undefined, color: "#fff176" },
      value: 5,
    },
  },
};

export const OutOfRangeValues: Story = {
  args: {
    start: { orientation: liberalism, value: 140 },
    end: { orientation: conservatism, value: 60 },
    comparison: { orientation: friend, value: -20, endValue: 140 },
  },
};

// The bar of a checkpoint card: no number on or next to a fill, and none in
// the description.
export const OneSidedWithoutValues: Story = {
  args: {
    start: { orientation: socialism, value: 64 },
    showValues: false,
  },
};

export const OneSidedSmallValueWithoutValues: Story = {
  args: {
    start: { orientation: socialism, value: 5 },
    showValues: false,
  },
};

export const DoubleSidedWithoutValues: Story = {
  args: {
    start: { orientation: liberalism, value: 69 },
    end: { orientation: conservatism, value: 31 },
    showValues: false,
    showLabels: true,
  },
};

// The description is the one passed in; the numbers are still drawn.
export const WithDescription: Story = {
  args: {
    start: { orientation: liberalism, value: 69 },
    end: { orientation: conservatism, value: 31 },
    showLabels: true,
    description:
      "„Orientation A” i „Orientation B”: wyższy wynik po stronie „Orientation A”",
  },
};

// The bar of a puzzle while it asks: the whole track hatched, with nothing on
// it that a value could be read from. It draws the same with any values.
export const Masked: Story = {
  args: {
    start: { orientation: liberalism, value: 69 },
    end: { orientation: conservatism, value: 31 },
    isMasked: true,
  },
};

export const MaskedWithLabels: Story = {
  args: {
    start: { orientation: liberalism, value: 69 },
    end: { orientation: conservatism, value: 31 },
    isMasked: true,
    showLabels: true,
  },
};

export const MarkerOnFill: Story = {
  args: {
    start: { orientation: socialism, value: 80 },
  },
};

export const LabelsWithDescendersAndAccents: Story = {
  args: {
    start: {
      orientation: { ...liberalism, name: "Progresywizm" },
      value: 69,
    },
    end: {
      orientation: { ...conservatism, name: "Źródła tradycji" },
      value: 31,
    },
    showLabels: true,
  },
};

// The icons of a quiz in use: bare glyphs smaller than the cap, each with a
// size of its own. They are drawn whole, at that size, in the middle of the
// cap - a wide one at the start, a tall one at the end.
export const Glyphs: Story = {
  args: {
    start: {
      orientation: {
        ...liberalism,
        name: "Progresywizm",
        color: "#9B59B6",
        imageUrl: GLYPHS.progressivism,
      },
      value: 24,
    },
    end: {
      orientation: {
        ...conservatism,
        name: "Tradycjonalizm",
        color: "#1ABC9C",
        imageUrl: GLYPHS.traditionalism,
      },
      value: 34,
    },
    showLabels: true,
  },
};

// The widest glyph a quiz in use has, 21 by 19 px, on a one-sided bar, and a
// glyph as the image of the other side of a comparison.
export const GlyphWidestWithComparison: Story = {
  args: {
    start: {
      orientation: {
        ...socialism,
        name: "Wolny rynek",
        imageUrl: GLYPHS.widest,
      },
      value: 62,
    },
    comparison: {
      orientation: {
        ...friend,
        type: "ideology",
        name: "Równość",
        imageUrl: GLYPHS.equality,
      },
      value: 30,
    },
    showLabels: true,
  },
};

// The friends of a group, in their tints, each with the value given.
const toGroup = (values: number[]) =>
  values.map((value, index) => ({
    endValue: 60,
    orientation: {
      id: `friend-${index}`,
      type: "person" as const,
      name: `Znajomy ${"ABCDE"[index]}`,
      color: [
        "oklch(76.5% 0.177 163.223)",
        "oklch(74.6% 0.16 232.661)",
        "oklch(82.8% 0.189 84.429)",
        "oklch(70.2% 0.183 293.541)",
        "oklch(71.2% 0.194 13.428)",
      ][index],
    },
    value,
  }));

export const GroupOfThree: Story = {
  args: {
    start: { orientation: liberalism, value: 45 },
    group: toGroup([20, 62, 85]),
  },
};

// Six people: five markers with close values, spread apart.
export const GroupOfSixClose: Story = {
  args: {
    start: { orientation: liberalism, value: 45 },
    group: toGroup([50, 51, 53, 55, 56]),
  },
};

// Five others on a bar with two sides, each at the proportion of their own
// two percents.
export const DoubleSidedGroup: Story = {
  args: {
    ...DoubleSidedProportional.args,
    group: toGroup([5, 20, 62, 85, 90]),
  },
};
