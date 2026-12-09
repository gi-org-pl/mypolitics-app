import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { DEFAULT_COMPASS_QUADRANTS } from "@/constants/results";
import type { Orientation as OrientationShape } from "@/types/orientation";
import { createCompassTrail } from "@/utils/vitest/survey/createCompassTrail";

import { CompassMap } from "./CompassMap";
import type { CompassMapPosition } from "./CompassMap.types";

// The literal value of --gi-light-primary, the colour of the line and of the
// dot: a quadrant filled with it is the hardest ground for both.
const LINE_COLOR = "oklch(0.4189 0.076 219.48)";

const FRIEND_IMAGE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#f4d7b5"/><circle cx="16" cy="13" r="6" fill="#8a5a3c"/><path d="M4 32c0-8 5-12 12-12s12 4 12 12Z" fill="#2c3e50"/></svg>',
)}`;

const friend: OrientationShape = {
  id: "friend",
  type: "person",
  name: "Rafał",
  imageUrl: FRIEND_IMAGE,
};

const MODERATE: CompassMapPosition = {
  x: -0.54,
  y: -0.34,
  level: "moderate",
  quadrant: "bottomLeft",
};

const EXTREME: CompassMapPosition = {
  x: 0.8,
  y: 0.7,
  level: "extreme",
  quadrant: "topRight",
};

const CENTRE: CompassMapPosition = {
  x: 0.1,
  y: -0.2,
  level: "centre",
  quadrant: "bottomRight",
};

// A route that leaves the middle of the map, loops through the two upper
// quadrants and ends in the lower left one.
const TRAIL = createCompassTrail([
  [0, 0],
  [0.14, 0.22],
  [0.02, 0.53],
  [-0.22, 0.59],
  [-0.51, 0.49],
  [-0.63, 0.22],
  [-0.55, -0.06],
  [-0.49, -0.31],
  [-0.65, -0.6],
]);

// A route that ends in the top right corner of the map.
const CORNER_TRAIL = createCompassTrail([
  [-0.4, -0.5],
  [0.1, -0.3],
  [0.3, 0.2],
  [0.75, 0.55],
  [1, 1],
]);

// A route along the edges of the map, through all four corners.
const EDGE_TRAIL = createCompassTrail([
  [-1, 1],
  [0, 1],
  [1, 1],
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, -1],
  [-1, 0],
  [-0.5, 0.2],
]);

// Uncertainty regions computed with getCompassRegion (80% of a bootstrap
// over the answers, smoothed), as the result module passes them, with the
// position they belong to.
const toRegion = (points: [number, number][]) =>
  points.map(([x, y]) => ({ x, y }));

// A real result near the centre: wide and short, because the horizontal axis
// has fewer questions than the vertical one.
const WIDE_REGION = toRegion([
  [0.213, -0.166],
  [0.199, -0.087],
  [0.15, -0.025],
  [0.086, 0.015],
  [0.022, 0.037],
  [-0.038, 0.047],
  [-0.095, 0.043],
  [-0.148, 0.033],
  [-0.202, 0.02],
  [-0.26, 0],
  [-0.323, -0.034],
  [-0.377, -0.09],
  [-0.406, -0.166],
  [-0.39, -0.245],
  [-0.34, -0.307],
  [-0.275, -0.346],
  [-0.21, -0.365],
  [-0.15, -0.371],
  [-0.095, -0.371],
  [-0.041, -0.367],
  [0.016, -0.358],
  [0.075, -0.335],
  [0.133, -0.297],
  [0.184, -0.24],
]);
const WIDE_POSITION: CompassMapPosition = {
  x: -0.108,
  y: -0.177,
  level: "centre",
  quadrant: "bottomLeft",
};

// A result next to the vertical axis: the region reaches into both upper
// quadrants.
const AXIS_REGION = toRegion([
  [0.405, 0.727],
  [0.364, 0.819],
  [0.254, 0.862],
  [0.164, 0.872],
  [0.102, 0.871],
  [0.057, 0.869],
  [0.019, 0.869],
  [-0.02, 0.869],
  [-0.065, 0.871],
  [-0.123, 0.868],
  [-0.208, 0.858],
  [-0.314, 0.816],
  [-0.362, 0.727],
  [-0.319, 0.636],
  [-0.212, 0.593],
  [-0.123, 0.584],
  [-0.064, 0.584],
  [-0.019, 0.586],
  [0.019, 0.586],
  [0.056, 0.586],
  [0.101, 0.584],
  [0.162, 0.584],
  [0.249, 0.594],
  [0.359, 0.635],
]);
const AXIS_POSITION: CompassMapPosition = {
  x: 0.037,
  y: 0.728,
  level: "moderate",
  quadrant: "topRight",
};

// A result at the threshold of the centre: the region crosses it.
const THRESHOLD_REGION = toRegion([
  [-0.085, 0.168],
  [-0.106, 0.253],
  [-0.158, 0.32],
  [-0.227, 0.363],
  [-0.295, 0.389],
  [-0.358, 0.406],
  [-0.422, 0.418],
  [-0.49, 0.42],
  [-0.559, 0.405],
  [-0.63, 0.376],
  [-0.693, 0.325],
  [-0.738, 0.253],
  [-0.746, 0.168],
  [-0.724, 0.087],
  [-0.682, 0.018],
  [-0.625, -0.035],
  [-0.558, -0.067],
  [-0.488, -0.08],
  [-0.422, -0.083],
  [-0.356, -0.078],
  [-0.289, -0.062],
  [-0.222, -0.032],
  [-0.158, 0.016],
  [-0.107, 0.084],
]);
const THRESHOLD_POSITION: CompassMapPosition = {
  x: -0.45,
  y: 0.165,
  level: "moderate",
  quadrant: "topLeft",
};

const meta = {
  title: "Shared/CompassMap",
  component: CompassMap,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: {
    quadrants: DEFAULT_COMPASS_QUADRANTS,
    position: MODERATE,
    description: "Kompas",
  },
} satisfies Meta<typeof CompassMap>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Moderate: Story = {};

export const Extreme: Story = {
  args: { position: EXTREME },
};

export const Centre: Story = {
  args: { position: CENTRE },
};

export const NoPosition: Story = {
  args: { position: null },
};

export const WithTrail: Story = {
  args: { trail: TRAIL, position: TRAIL.at(-1) },
};

export const TrailToACorner: Story = {
  args: { trail: CORNER_TRAIL, position: CORNER_TRAIL.at(-1) },
};

// Every extreme of both axes: the line runs to each edge and each corner.
export const TrailAlongTheEdges: Story = {
  args: { trail: EDGE_TRAIL, position: EDGE_TRAIL.at(-1) },
};

// The filled quadrant in the colour of the line: the light edge keeps the
// line visible.
export const TrailOnAMatchingColour: Story = {
  args: {
    quadrants: {
      ...DEFAULT_COMPASS_QUADRANTS,
      bottomLeft: { color: LINE_COLOR },
    },
    trail: TRAIL,
    position: TRAIL.at(-1),
  },
};

export const DotTopLeftCorner: Story = {
  args: {
    position: { x: -1, y: 1, level: "extreme", quadrant: "topLeft" },
  },
};

export const DotBottomRightCorner: Story = {
  args: {
    position: { x: 1, y: -1, level: "extreme", quadrant: "bottomRight" },
  },
};

export const WithComparison: Story = {
  args: {
    otherOrientation: friend,
    otherPosition: { x: 0.45, y: 0.6 },
  },
};

export const NoQuadrantColours: Story = {
  args: { quadrants: undefined, trail: TRAIL, position: TRAIL.at(-1) },
};

// The reported collision: a friend standing right by the taker. The dot and
// the friend's mark are drawn apart; the halos stay on the points.
export const FriendNextToTaker: Story = {
  args: {
    otherOrientation: friend,
    otherPosition: { x: MODERATE.x + 0.03, y: MODERATE.y - 0.02 },
  },
};

// Five friends of a group close together, and the taker among them.
export const GroupOfSix: Story = {
  args: {
    others: [0, 1, 2, 3, 4].map((index) => ({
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
      position: { x: MODERATE.x + index * 0.04, y: MODERATE.y + 0.03 },
    })),
  },
};

// An orientation of the quiz: its image on its colour.
export const Orientation: Story = {
  args: {
    otherOrientation: {
      id: "liberal",
      type: "ideology",
      name: "Liberał",
      color: "#e2b93b",
      imageUrl: FRIEND_IMAGE,
    },
    otherPosition: EXTREME,
  },
};

export const RegionWide: Story = {
  args: { position: WIDE_POSITION, region: WIDE_REGION },
};

export const RegionAcrossTheVerticalAxis: Story = {
  args: { position: AXIS_POSITION, region: AXIS_REGION },
};

export const RegionAcrossTheCentreThreshold: Story = {
  args: { position: THRESHOLD_POSITION, region: THRESHOLD_REGION },
};

// A region smaller than the halo is not passed: the map draws the halo.
export const RegionSmallerThanTheHalo: Story = {
  args: {
    position: {
      x: -0.866,
      y: -0.892,
      level: "extreme",
      quadrant: "bottomLeft",
    },
    region: null,
  },
};

export const RegionOnAPhone: Story = {
  args: { position: WIDE_POSITION, region: WIDE_REGION },
  globals: { viewport: { value: "iphone12" } },
};

export const RegionAcrossTheVerticalAxisOnAPhone: Story = {
  args: { position: AXIS_POSITION, region: AXIS_REGION },
  globals: { viewport: { value: "iphone12" } },
};

export const RegionAcrossTheCentreThresholdOnAPhone: Story = {
  args: { position: THRESHOLD_POSITION, region: THRESHOLD_REGION },
  globals: { viewport: { value: "iphone12" } },
};

export const RegionSmallerThanTheHaloOnAPhone: Story = {
  args: { ...RegionSmallerThanTheHalo.args },
  globals: { viewport: { value: "iphone12" } },
};
