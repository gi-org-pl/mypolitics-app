import {
  DEFAULT_AXIS_SCALE,
  DEFAULT_MARKER_POSITION,
  MAX_AXIS_VALUE,
  MIN_AXIS_VALUE,
} from "@/constants/axis";
import type {
  NolanPoleSide,
  NolanQuadrantKey,
  ResultModule,
  ResultModuleColumn,
  ResultModuleKey,
  ResultModuleLowMatch,
  ResultModuleType,
  ResultModuleValueDefinition,
} from "@/types/results";
import { toValueDefinitions } from "@/utils/result-modules/values/toValueDefinitions";
import { toValueKeys } from "@/utils/result-modules/values/toValueKeys";
import type { MatchBand } from "@/utils/results/getMatchBand";

// The colour of each band of a match: the result header's confidence, its
// low-match notice and the ring around a result's image.
export const MATCH_BAND_CLASS_NAMES: Record<MatchBand, string> = {
  none: "text-gi-red",
  partial: "text-gi-orange",
  match: "text-gi-green",
};

// Where a match starts to be weak, partial and full, in the whole percent it is
// shown as.
export const WEAK_MATCH_FROM = 26;
export const PARTIAL_MATCH_FROM = 50;
export const MATCH_FROM = 80;

export const MIN_CONFIDENCE = 0;
export const MAX_CONFIDENCE = 100;

// Literal values of the Athena palette tokens named beside them: a bar's
// colour check accepts no CSS variables, so the tokens cannot be referenced.
export const MATCH_BAND_COLORS: Record<MatchBand, string> = {
  none: "oklch(0.601 0.2132 25.79)", // --gi-red
  partial: "oklch(0.7387 0.1464 73.45)", // --gi-orange
  match: "oklch(0.6166 0.1744 138.04)", // --gi-green
};

// The Nolan chart: the distance from the centre at which a position is
// moderate and extreme, and the quadrant each pair of poles stands for.
export const MAP_MODERATE_RADIUS = Math.SQRT2 / 3;
export const MAP_EXTREME_RADIUS = 1;

export const LEVEL_TOLERANCE = 1e-9;

// How the answers built a compass position (the dialog that explains it): the
// move from which a category gets an arrow and a move along one axis is
// named, the move from which it is a clear one rather than a slight one, how
// many answers are listed per axis, and the window of the zoomed map - the
// margin around what it shows and the least it shows each way from its
// centre, in compass units.
export const CONTRIBUTION_MOVE_MIN = 0.02;
export const CONTRIBUTION_CLEAR_MOVE_MIN = 0.08;
export const TOP_ANSWERS_COUNT = 3;
export const ZOOM_WINDOW_MARGIN = 1.6;
export const ZOOM_WINDOW_MIN_HALF = 0.3;

// The colours of the categories of a quiz on the map of contributions, by
// the category's place among the quiz's categories: Athena's categorical
// tokens. A sixth category starts the list again.
export const CATEGORY_COLORS = [
  "var(--gi-category-1)",
  "var(--gi-category-2)",
  "var(--gi-category-3)",
  "var(--gi-category-4)",
  "var(--gi-category-5)",
] as const;

export const QUADRANT_BY_POLES: Record<
  NolanPoleSide,
  Record<NolanPoleSide, NolanQuadrantKey>
> = {
  start: { start: "bottomLeft", end: "topLeft" },
  end: { start: "bottomRight", end: "topRight" },
};

// The colours a compass is drawn in when the quiz sends none, by corner: red
// top left, blue top right, green bottom left, purple bottom right. Literal
// values of the Tailwind palette tokens named beside them - the tokens
// closest to the colours of the design: the map's colour check accepts no CSS
// variables, so the tokens cannot be referenced.
export const DEFAULT_COMPASS_QUADRANTS: Record<
  NolanQuadrantKey,
  { color: string }
> = {
  topLeft: { color: "oklch(70.4% 0.191 22.216)" }, // --color-red-400
  topRight: { color: "oklch(74.6% 0.16 232.661)" }, // --color-sky-400
  bottomLeft: { color: "oklch(76.5% 0.177 163.223)" }, // --color-emerald-400
  bottomRight: { color: "oklch(54.1% 0.281 293.009)" }, // --color-violet-600
};

// How many rows a list shows before its fold when nothing says otherwise.
export const DEFAULT_VISIBLE_ROWS = 3;

// The result modules configuration: what a field of a record may hold, as the
// API sends it.
export const RESULT_MODULE_TYPES = [
  "header",
  "single_axis",
  "double_axis",
  "multi_axis",
  "horizontal_bar",
  "nolan_chart",
  "archetype",
  "traits",
] as const satisfies readonly ResultModuleType[];

export const RESULT_MODULE_COLUMNS = [
  "start",
  "end",
] as const satisfies readonly ResultModuleColumn[];

// What a field of a record holds when it is missing or cannot be read.
export const RESULT_MODULE_DEFAULTS = {
  column: "start",
} as const satisfies Partial<ResultModule>;

// The header: the one module type that stands outside the order of the
// modules.
export const HEADER_MODULE_TYPE = "header" satisfies ResultModuleType;

// The values of a record. Everything about a module beyond what it is, where
// it stands and what it points at is a pair of a key and a value, and two
// tables hold everything about a key: what it may hold, and which module
// types read it. A new setting, a new label and a new colour are an entry in
// the first and its key in the second, and nothing else about a record
// changes: not its type, not the way it is read from the API. No other place
// names a key: the app reads one through `getModuleValues`, and a quiz editor
// builds its form from these two tables. The kind of a key also says where a
// record keeps it: a text the author writes in each language among its
// `copies`, every other kind in its `config`, as the API does.

// What starts the key of a text a module shows in a place of its own, and of
// a colour it paints one in.
export const LABEL_KEY_PREFIX = "label.";
export const COLOR_KEY_PREFIX = "color.";

// What a module without `lowMatch` does. The API has no word for it: a saved
// module leaves the key out.
export const DEFAULT_LOW_MATCH = "closest";

// The names on the map: its middle, a lean along each axis by pole and level,
// and each corner by level, in full and in a shorter form for a narrow card.
const NOLAN_CHART_LABEL_NAMES = [
  "centre",
  "horizontalStartModerate",
  "horizontalStartExtreme",
  "horizontalEndModerate",
  "horizontalEndExtreme",
  "verticalStartModerate",
  "verticalStartExtreme",
  "verticalEndModerate",
  "verticalEndExtreme",
  "topLeftModerate",
  "topLeftExtreme",
  "topLeftModerateShort",
  "topLeftExtremeShort",
  "topRightModerate",
  "topRightExtreme",
  "topRightModerateShort",
  "topRightExtremeShort",
  "bottomLeftModerate",
  "bottomLeftExtreme",
  "bottomLeftModerateShort",
  "bottomLeftExtremeShort",
  "bottomRightModerate",
  "bottomRightExtreme",
  "bottomRightModerateShort",
  "bottomRightExtremeShort",
] as const;

// The corners of the map, each painted in a colour.
const NOLAN_CHART_CORNERS = [
  "topLeft",
  "topRight",
  "bottomLeft",
  "bottomRight",
] as const satisfies readonly NolanQuadrantKey[];

// The keys of the map: `label.` and each of its names, `color.` and each of
// its corners.
const NOLAN_CHART_LABEL_KEYS = toValueKeys(
  LABEL_KEY_PREFIX,
  NOLAN_CHART_LABEL_NAMES,
);
const NOLAN_CHART_COLOR_KEYS = toValueKeys(
  COLOR_KEY_PREFIX,
  NOLAN_CHART_CORNERS,
);

// A text the author writes in each language of the quiz, and a colour. Left
// out, a key of either kind is absent: the module then says or paints what it
// does by itself.
const LOCALIZED_TEXT = {
  kind: "localizedText",
} as const satisfies ResultModuleValueDefinition;
const COLOR = { kind: "color" } as const satisfies ResultModuleValueDefinition;

// What each key may hold, and what it is when a record leaves it out or holds
// anything else. The same for every type that reads the key.
export const RESULT_MODULE_VALUE_DEFINITIONS = {
  // The card's name, written by the author.
  title: LOCALIZED_TEXT,
  // The author's explanation of the module.
  description: LOCALIZED_TEXT,
  // Which of its orientations the module shows.
  selection: {
    kind: "choice",
    choices: ["all", "linked_to_leader"],
    fallback: "all",
  },
  // Whether its rows are one list or one list per category. A multi axis
  // without grouping draws every axis on a row of its own; by category it puts
  // the axes of a category behind the first of them.
  groupBy: { kind: "choice", choices: ["none", "category"], fallback: "none" },
  // The reference line on every bar of the module. The word `none` switches
  // it off.
  marker: {
    kind: "number",
    min: MIN_AXIS_VALUE,
    max: MAX_AXIS_VALUE,
    off: { word: "none", reads: false },
    fallback: DEFAULT_MARKER_POSITION,
  },
  // How the bars with two sides are read: the sides share the whole bar and
  // add up to 100%, or each has its own percent with a gap between them.
  axisScale: {
    kind: "choice",
    choices: ["proportional", "separate"],
    fallback: DEFAULT_AXIS_SCALE,
  },
  // How many rows a list shows before its fold.
  visibleRows: {
    kind: "number",
    min: 1,
    max: Number.MAX_SAFE_INTEGER,
    fallback: DEFAULT_VISIBLE_ROWS,
  },
  // What a module does with a leader below a partial match: says that
  // nothing matches, names it from a weak match up, or names it with its
  // value all the same (`NAMED_MATCH_FROM`).
  lowMatch: {
    kind: "choice",
    choices: ["no_match", DEFAULT_LOW_MATCH, "named"],
    fallback: DEFAULT_LOW_MATCH,
  },
  // The label of the link to the website of the header's orientation.
  "label.link": LOCALIZED_TEXT,
  // What the header says under a leader it names below a partial match.
  "label.lowMatch": LOCALIZED_TEXT,
  // The name of the comparison with the header's orientations. Kept so that an
  // existing draft still reads; the comparison tab does not use it.
  "label.compare": LOCALIZED_TEXT,
  // What a ranking says when its selection leaves nothing to rank. With it
  // the card is drawn; without it there is no card.
  "label.empty": LOCALIZED_TEXT,
  // A name on the map, and the colour of a corner of it.
  ...toValueDefinitions(NOLAN_CHART_LABEL_KEYS, LOCALIZED_TEXT),
  ...toValueDefinitions(NOLAN_CHART_COLOR_KEYS, COLOR),
} as const satisfies Record<string, ResultModuleValueDefinition>;

// The keys each module type reads. A key that is not listed for a type is
// never read from a record of that type. Every type reads `description`.
export const RESULT_MODULE_KEYS = {
  header: [
    "description",
    "lowMatch",
    "label.link",
    "label.lowMatch",
    "label.compare",
  ],
  single_axis: ["description", "marker"],
  double_axis: ["description", "marker", "axisScale"],
  multi_axis: ["title", "description", "groupBy", "marker", "axisScale"],
  horizontal_bar: [
    "title",
    "description",
    "selection",
    "groupBy",
    "visibleRows",
    "label.empty",
  ],
  nolan_chart: [
    "description",
    "axisScale",
    ...NOLAN_CHART_LABEL_KEYS,
    ...NOLAN_CHART_COLOR_KEYS,
  ],
  archetype: ["title", "description", "lowMatch"],
  traits: ["title", "description"],
} as const satisfies Record<ResultModuleType, readonly ResultModuleKey[]>;

// The shown percent from which each choice of `lowMatch` names the leader.
export const NAMED_MATCH_FROM: Record<ResultModuleLowMatch, number> = {
  no_match: PARTIAL_MATCH_FROM,
  closest: WEAK_MATCH_FROM,
  named: MIN_CONFIDENCE,
};

// The sheet a result is read on: a white card with rounded corners that is a
// container for what is inside it, with its outline drawn over its content so
// that it takes none of the width. The result and its loading skeleton share
// it, so that one takes the place of the other without a jump.
export const RESULTS_SHEET_CLASS_NAME =
  "@container relative w-full min-w-0 overflow-hidden rounded-4xl bg-white after:pointer-events-none after:absolute after:inset-0 after:rounded-4xl after:border after:border-gi-dark-ash after:content-['']";

// The space the sheet keeps around the content of a tab: 16 px on a narrow
// sheet, the design's 24 px from the width the two columns start at. It is
// published as `--results-panel-padding`.
export const RESULTS_PANEL_PADDING_CLASS_NAME =
  "p-(--results-panel-padding) [--results-panel-padding:--spacing(4)] @[44rem]:[--results-panel-padding:--spacing(6)]";

// The uncertainty region of the compass position (`getCompassRegion`): the
// draws of the bootstrap, the directions of its polygon, the share of the
// draws the polygon holds, the step its per-direction quantile rises by until
// it holds that share, the window of the smoothing of its radii, and the
// purpose its random sequence is seeded with.
export const COMPASS_REGION_DRAWS = 500;
export const COMPASS_REGION_DIRECTIONS = 24;
export const COMPASS_REGION_COVERAGE = 0.8;
export const COMPASS_REGION_LEVEL_STEP = 0.005;
export const COMPASS_REGION_SMOOTHING_WINDOW = 3;
export const COMPASS_REGION_PURPOSE = "compass-region";

// The whole map in compass units, counter-clockwise with y up: what a region
// is cut to.
export const COMPASS_MAP_SQUARE = [
  { x: -1, y: -1 },
  { x: 1, y: -1 },
  { x: 1, y: 1 },
  { x: -1, y: 1 },
] as const;

// The halo the map draws around the dot when there is no region: 56 px wide
// on the design's 245 px map, which spans 2 compass units. A region whose
// area is smaller than the halo's is not drawn; the halo is.
export const COMPASS_HALO_RADIUS = 28 / (245 / 2);
export const COMPASS_HALO_AREA = Math.PI * COMPASS_HALO_RADIUS ** 2;
