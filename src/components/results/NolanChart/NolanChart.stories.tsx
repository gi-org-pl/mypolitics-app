import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, userEvent, within } from "storybook/test";

import { COMPARISON_TINTS } from "@/constants/comparison";
import type { Orientation } from "@/types/orientation";
import type { CompassPlanePoint, NolanAxisValues } from "@/types/results";
import {
  RESULT_CONTRIBUTIONS,
  RESULT_REGION,
  RESULT_WITH_REGION,
} from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { getNolanPosition } from "@/utils/results/getNolanPosition";
import { NolanChart } from "./NolanChart";
import type {
  NolanAxis,
  NolanChartProps,
  NolanLevelNames,
} from "./NolanChart.types";

const createIconUrl = (content: string): string =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${content}</svg>`,
  )}`;

// The icons of the orientations at the ends of the axes, as a quiz sends
// them. The rows draw arrows in their place; the icons show in the dialog
// each arrow opens.
const GEAR_ICON = createIconUrl(
  '<circle cx="16" cy="16" r="5" fill="none" stroke="white" stroke-width="3"/><path d="M16 6v4M16 22v4M6 16h4M22 16h4M9 9l3 3M20 20l3 3M9 23l3-3M20 12l3-3" stroke="white" stroke-width="3" stroke-linecap="round"/>',
);
const COIN_ICON = createIconUrl(
  '<rect x="6" y="10" width="20" height="12" rx="2" fill="none" stroke="white" stroke-width="2.5"/><circle cx="16" cy="16" r="3" fill="white"/>',
);
const RISE_ICON = createIconUrl(
  '<path d="M6 22l7-7 4 4 9-9M20 10h6v6" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
);
const HOURGLASS_ICON = createIconUrl(
  '<path d="M10 6h12M10 26h12M11 6c0 6 10 6 10 10s-10 4-10 10M21 6c0 6-10 6-10 10s10 4 10 10" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"/>',
);

const PLACEHOLDER_ICON = createIconUrl(
  '<path transform="translate(8 8)" fill-rule="evenodd" d="M0 0v16h16V0H0Zm2.28 1.33L8 7.06l5.72-5.73H2.28Zm12.39.95L8.94 8l5.73 5.72V2.28Zm-.95 12.39L8 8.94l-5.72 5.73h11.44ZM1.33 13.72 7.06 8 1.33 2.28v11.44Z" fill="white"/>',
);

const FRIEND_IMAGE = createIconUrl(
  '<rect width="32" height="32" fill="#f4d7b5"/><circle cx="16" cy="13" r="6" fill="#8a5a3c"/><path d="M4 32c0-8 5-12 12-12s12 4 12 12Z" fill="#2c3e50"/>',
);

const RED = "#eb5760";
const BLUE = "#57bfeb";
const GREEN = "#36db8b";
const PURPLE = "#8443e9";
const YELLOW = "#fff176";

const createAxis = (
  name: string,
  [startName, startIcon, startNames, startValue]: [
    string,
    string,
    NolanLevelNames | undefined,
    number?,
  ],
  [endName, endIcon, endNames, endValue]: [
    string,
    string,
    NolanLevelNames | undefined,
    number?,
  ],
): NolanAxis => ({
  name,
  start: {
    entry: {
      orientation: {
        id: `${name}-start`,
        type: "ideology",
        name: startName,
        imageUrl: startIcon,
      },
      value: startValue,
    },
    names: startNames,
  },
  end: {
    entry: {
      orientation: {
        id: `${name}-end`,
        type: "ideology",
        name: endName,
        imageUrl: endIcon,
      },
      value: endValue,
    },
    names: endNames,
  },
});

const LEFT_NAMES: NolanLevelNames = {
  moderate: "Umiarkowana lewica",
  extreme: "Skrajna lewica",
};
const RIGHT_NAMES: NolanLevelNames = {
  moderate: "Umiarkowana prawica",
  extreme: "Skrajna prawica",
};

const createEconomy = (start?: number, end?: number): NolanAxis =>
  createAxis(
    "Gospodarka",
    ["Lewica gospodarcza", GEAR_ICON, LEFT_NAMES, start],
    ["Prawica gospodarcza", COIN_ICON, RIGHT_NAMES, end],
  );

const createWorldview = (start?: number, end?: number): NolanAxis =>
  createAxis(
    "Światopogląd",
    ["Lewica światopoglądowa", RISE_ICON, LEFT_NAMES, start],
    ["Prawica światopoglądowa", HOURGLASS_ICON, RIGHT_NAMES, end],
  );

const QUADRANTS: NolanChartProps["quadrants"] = {
  topLeft: {
    color: RED,
    names: {
      moderate: "Umiarkowana czerwona",
      moderateShort: "Um. czerwona",
      extreme: "Skrajna czerwona",
      extremeShort: "Skr. czerwona",
    },
  },
  topRight: {
    color: BLUE,
    names: {
      moderate: "Umiarkowana niebieska",
      moderateShort: "Um. niebieska",
      extreme: "Skrajna niebieska",
      extremeShort: "Skr. niebieska",
    },
  },
  bottomLeft: {
    color: GREEN,
    names: {
      moderate: "Umiarkowana zielona",
      moderateShort: "Um. zielona",
      extreme: "Skrajna zielona",
      extremeShort: "Skr. zielona",
    },
  },
  bottomRight: {
    color: PURPLE,
    names: {
      moderate: "Umiarkowana fioletowa",
      moderateShort: "Um. fioletowa",
      extreme: "Skrajna fioletowa",
      extremeShort: "Skr. fioletowa",
    },
  },
};

const friend: Orientation = {
  id: "friend",
  type: "person",
  name: "Rafał",
  imageUrl: FRIEND_IMAGE,
};

// An uncertainty region of 24 points around the position the side values
// give, wider one way than the other and a little uneven, as a spread
// result's region is; kept on the map.
const createRegion = (
  horizontal: NolanAxisValues,
  vertical: NolanAxisValues,
  [radiusX, radiusY]: [number, number],
): CompassPlanePoint[] => {
  const centre = getNolanPosition(horizontal, vertical) ?? { x: 0, y: 0 };

  return Array.from({ length: 24 }, (_, index) => {
    const angle = (index / 24) * 2 * Math.PI;
    const wobble = 1 + 0.12 * Math.sin(3 * angle);
    const clamp = (value: number) => Math.max(-1, Math.min(1, value));

    return {
      x: clamp(centre.x + radiusX * wobble * Math.cos(angle)),
      y: clamp(centre.y + radiusY * wobble * Math.sin(angle)),
    };
  });
};

// Friends of a comparison, each in the tint of their slot.
const createFriend = (slot: number, name: string): Orientation => ({
  id: `friend-${slot}`,
  type: "person",
  name,
  imageUrl: FRIEND_IMAGE,
  color: COMPARISON_TINTS[slot],
});

// A friend with their side values and, when their answers are spread, their
// region.
const createComparison = (
  slot: number,
  name: string,
  horizontal: NolanAxisValues,
  vertical: NolanAxisValues,
  radii?: [number, number],
) => ({
  orientation: createFriend(slot, name),
  horizontal,
  vertical,
  ...(radii ? { region: createRegion(horizontal, vertical, radii) } : {}),
});

const meta = {
  title: "Results/NolanChart",
  component: NolanChart,
  args: {
    horizontal: createEconomy(77, 23),
    vertical: createWorldview(67, 33),
    quadrants: QUADRANTS,
    centreName: "Centrum",
    onStatsClick: fn(),
    onInfoClick: fn(),
  },
} satisfies Meta<typeof NolanChart>;

export default meta;

type Story = StoryObj<typeof meta>;

const openCard: Story["play"] = async ({ canvasElement }) => {
  const control = within(canvasElement).getByRole("button", {
    name: "Pokaż osie",
  });

  await userEvent.click(control);
};

export const Standard: Story = {
  args: {
    horizontal: createAxis(
      "X Axis Name",
      ["Orientation A", PLACEHOLDER_ICON, undefined, 50],
      ["Orientation B", PLACEHOLDER_ICON, undefined, 50],
    ),
    vertical: createAxis(
      "Y Axis Name",
      ["Orientation C", PLACEHOLDER_ICON, undefined, 50],
      ["Orientation D", PLACEHOLDER_ICON, undefined, 50],
    ),
    centreName: "Quadrant name and level",
  },
};

export const Centre: Story = {
  args: {
    horizontal: createEconomy(50, 50),
    vertical: createWorldview(50, 50),
  },
};

export const Moderate: Story = {};

export const ModerateOpen: Story = {
  play: openCard,
};

export const ExtremeOpen: Story = {
  args: {
    horizontal: createEconomy(0, 100),
    vertical: createWorldview(100, 0),
  },
  play: openCard,
};

export const Comparison: Story = {
  args: {
    ...ExtremeOpen.args,
    comparison: {
      orientation: friend,
      horizontal: { start: 58, end: 42 },
      vertical: { start: 68, end: 32 },
    },
  },
  play: openCard,
};

export const NoPosition: Story = {
  args: {
    horizontal: createEconomy(),
    vertical: createWorldview(67, 33),
  },
};

export const OnAnAxis: Story = {
  args: {
    horizontal: createEconomy(50, 50),
    vertical: createWorldview(20, 80),
  },
  play: openCard,
};

export const OnAnEdge: Story = {
  args: {
    horizontal: createEconomy(0, 100),
    vertical: createWorldview(40, 60),
  },
};

export const CornerTopLeft: Story = {
  args: {
    horizontal: createEconomy(100, 0),
    vertical: createWorldview(0, 100),
  },
};

export const CornerTopRight: Story = {
  args: {
    horizontal: createEconomy(0, 100),
    vertical: createWorldview(0, 100),
  },
};

export const CornerBottomLeft: Story = {
  args: {
    horizontal: createEconomy(100, 0),
    vertical: createWorldview(100, 0),
  },
};

export const CornerBottomRight: Story = {
  args: {
    horizontal: createEconomy(0, 100),
    vertical: createWorldview(100, 0),
  },
};

export const ComparisonAtCorner: Story = {
  args: {
    comparison: {
      orientation: friend,
      horizontal: { start: 0, end: 100 },
      vertical: { start: 0, end: 100 },
    },
  },
};

export const ComparisonSamePosition: Story = {
  args: {
    comparison: {
      orientation: friend,
      horizontal: { start: 77, end: 23 },
      vertical: { start: 67, end: 33 },
    },
  },
};

export const ComparisonWithoutPosition: Story = {
  args: {
    comparison: {
      orientation: friend,
      horizontal: { start: 58, end: 42 },
      vertical: {},
    },
  },
  play: openCard,
};

export const ComparisonWithoutImage: Story = {
  args: {
    comparison: {
      orientation: { id: "friend", type: "person", name: "Rafał" },
      horizontal: { start: 30, end: 70 },
      vertical: { start: 40, end: 60 },
    },
  },
};

export const NoShortNames: Story = {
  args: {
    quadrants: {
      ...QUADRANTS,
      bottomLeft: {
        color: GREEN,
        names: { moderate: "Umiarkowana zielona", extreme: "Skrajna zielona" },
      },
    },
  },
};

export const MissingNames: Story = {
  args: {
    horizontal: createAxis(
      "Gospodarka",
      ["Lewica gospodarcza", GEAR_ICON, undefined, 77],
      ["Prawica gospodarcza", COIN_ICON, undefined, 23],
    ),
    quadrants: { ...QUADRANTS, bottomLeft: { color: GREEN } },
  },
  play: openCard,
};

export const NoQuadrantColor: Story = {
  args: {
    quadrants: {
      topLeft: { names: QUADRANTS.topLeft.names },
      topRight: { names: QUADRANTS.topRight.names },
      bottomLeft: { names: QUADRANTS.bottomLeft.names },
      bottomRight: { names: QUADRANTS.bottomRight.names },
    },
  },
  play: openCard,
};

export const DarkQuadrantColor: Story = {
  args: {
    quadrants: {
      ...QUADRANTS,
      bottomLeft: { ...QUADRANTS.bottomLeft, color: "#192430" },
    },
  },
  play: openCard,
};

export const LightColorModerate: Story = {
  args: {
    quadrants: {
      ...QUADRANTS,
      bottomLeft: { ...QUADRANTS.bottomLeft, color: YELLOW },
    },
  },
  play: openCard,
};

export const LightColorExtreme: Story = {
  args: {
    ...LightColorModerate.args,
    horizontal: createEconomy(100, 0),
    vertical: createWorldview(100, 0),
  },
  play: openCard,
};

// The left-bottom quadrant of the identity quiz: a green too pale for its
// name to be read on its tint, or for white to be read on it.
const MID_GREEN = "#00d492";

export const MidColorModerate: Story = {
  args: {
    quadrants: {
      ...QUADRANTS,
      bottomLeft: { ...QUADRANTS.bottomLeft, color: MID_GREEN },
    },
  },
};

export const MidColorExtreme: Story = {
  args: {
    ...MidColorModerate.args,
    horizontal: createEconomy(100, 0),
    vertical: createWorldview(100, 0),
  },
};

// The names the axes of the identity quiz have, on the card of a 320 px
// screen: the pills take the next size of the type, and the names are whole.
export const IdentityQuizAxisNames: Story = {
  args: {
    horizontal: { ...createEconomy(89, 11), name: "gospodarczo" },
    vertical: { ...createWorldview(75, 25), name: "światopoglądowo" },
  },
};

export const LongNames: Story = {
  args: {
    horizontal: createAxis(
      "Stosunek do roli państwa w gospodarce i redystrybucji dochodów",
      [
        "Lewica gospodarcza",
        GEAR_ICON,
        { moderate: "Umiarkowany zwolennik aktywnej roli państwa" },
        77,
      ],
      ["Prawica gospodarcza", COIN_ICON, RIGHT_NAMES, 23],
    ),
    vertical: createAxis(
      "Stosunek do tradycji, obyczajów i zmian społecznych",
      [
        "Lewica światopoglądowa",
        RISE_ICON,
        { moderate: "Umiarkowany zwolennik zmian obyczajowych" },
        67,
      ],
      ["Prawica światopoglądowa", HOURGLASS_ICON, RIGHT_NAMES, 33],
    ),
    quadrants: {
      ...QUADRANTS,
      bottomLeft: {
        color: GREEN,
        names: {
          moderate:
            "Umiarkowana lewica socjalna o poglądach postępowych i proeuropejskich",
        },
      },
    },
  },
  play: openCard,
};

// With how the answers built the position: the header offers the dialog
// that shows it, first among its actions.
export const WithContributions: Story = {
  args: { contributions: RESULT_CONTRIBUTIONS },
};

export const WithContributionsOpen: Story = {
  args: { contributions: RESULT_CONTRIBUTIONS },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: /^Droga do wyniku/,
      }),
    );
  },
};

// The uncertainty region of a spread result in place of the halo.
export const WithRegion: Story = {
  args: {
    region: createRegion(
      { start: 77, end: 23 },
      { start: 67, end: 33 },
      [0.32, 0.22],
    ),
  },
};

export const WithRegionOnAPhone: Story = {
  args: WithRegion.args,
  globals: { viewport: { value: "iphone12" } },
};

// The dialog of how the answers built the position draws the region on its
// zoomed map too.
export const WithRegionAndContributionsOpen: Story = {
  args: {
    horizontal: createEconomy(55, 45),
    vertical: createWorldview(59, 41),
    contributions: RESULT_WITH_REGION,
    region: RESULT_REGION,
  },
  play: WithContributionsOpen.play,
};

// Two people: each region in its own colour - the taker's outlined beside
// the friend's.
export const ComparisonWithRegions: Story = {
  args: {
    ...WithRegion.args,
    comparison: createComparison(
      0,
      "Rafał",
      { start: 58, end: 42 },
      { start: 40, end: 60 },
      [0.25, 0.3],
    ),
  },
};

// Five people: four friends, three with a region and one whose answers agree
// and keeps the hatched halo. The regions overlap and stay readable.
const GROUP = [
  createComparison(
    0,
    "Ania",
    { start: 58, end: 42 },
    { start: 40, end: 60 },
    [0.25, 0.3],
  ),
  createComparison(
    1,
    "Bartek",
    { start: 30, end: 70 },
    { start: 62, end: 38 },
    [0.3, 0.2],
  ),
  createComparison(
    2,
    "Celina",
    { start: 45, end: 55 },
    { start: 50, end: 50 },
    [0.35, 0.28],
  ),
  createComparison(3, "Darek", { start: 20, end: 80 }, { start: 20, end: 80 }),
];

export const GroupWithRegions: Story = {
  args: { ...WithRegion.args, comparisons: GROUP },
};

export const GroupWithRegionsOnAPhone: Story = {
  args: GroupWithRegions.args,
  globals: { viewport: { value: "iphone12" } },
};

// Sides of several orientations each, as in the identity quiz: the value of
// a side counts them all, and the arrow of a side lists them with their own
// scores and their influence on the axis.
const createMember = (
  id: string,
  name: string,
  imageUrl: string,
  value: number,
  pull: number,
) => ({
  orientation: { id, type: "ideology" as const, name, imageUrl, color: GREEN },
  value,
  pull,
});

const SEVERAL_ECONOMY: NolanAxis = {
  ...createEconomy(51, 21),
  start: {
    ...createEconomy(51, 21).start,
    members: [
      createMember("unions", "Związki zawodowe", GEAR_ICON, 70, 35),
      createMember("welfare", "Państwo opiekuńcze", RISE_ICON, 32, 16),
    ],
  },
  end: {
    ...createEconomy(51, 21).end,
    members: [
      createMember("market", "Wolny rynek", COIN_ICON, 30, 15),
      createMember("taxes", "Niskie podatki", HOURGLASS_ICON, 12, 6),
    ],
  },
};

export const SeveralOrientationsPerSide: Story = {
  args: {
    horizontal: SEVERAL_ECONOMY,
    vertical: createWorldview(37, 32),
  },
  play: openCard,
};

// The arrow at the right end of the economic row pressed: what moves the
// taker to the right.
export const SideDialog: Story = {
  args: SeveralOrientationsPerSide.args,
  play: async (context) => {
    await openCard?.(context);
    await userEvent.click(
      within(context.canvasElement).getByRole("button", {
        name: "Co przesuwa Cię w prawo",
      }),
    );
  },
};

export const SideDialogOnAPhone: Story = {
  ...SideDialog,
  globals: { viewport: { value: "iphone12" } },
};
