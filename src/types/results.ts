import type { ReactNode } from "react";

import type {
  RESULT_MODULE_KEYS,
  RESULT_MODULE_VALUE_DEFINITIONS,
} from "@/constants/results";
import type { AvatarValue } from "@/types/avatar";
import type { AxisScale } from "@/types/axis";
import type { ScoreTotal } from "@/types/checkpoint";
import type { DeclaredGender, Orientation } from "@/types/orientation";
import type { ResultInputAnswer, Survey, SurveyAxis } from "@/types/survey";
import type { TranslatedText } from "@/types/text";
import type { MatchBand } from "@/utils/results/getMatchBand";

export interface ResultEntry {
  orientation: Orientation;
  value?: number;
}

export interface RankedComparison {
  orientation: Orientation;
  values: Record<string, number>;
}

export type NolanLevel = "centre" | "moderate" | "extreme";

export type NolanPoleSide = "start" | "end";

// The two axes of the map: the slots of its pole names begin with these.
export type NolanAxisDirection = "horizontal" | "vertical";

export type NolanQuadrantKey =
  "topLeft" | "topRight" | "bottomLeft" | "bottomRight";

export interface NolanAxisValues {
  start?: number;
  end?: number;
}

export interface NolanPosition {
  x: number;
  y: number;
  r: number;
  level: NolanLevel;
  quadrant: NolanQuadrantKey;
  poles: { horizontal: NolanPoleSide; vertical: NolanPoleSide };
}

// A point of the compass plane: x and y from -1 to 1, y up.
export interface CompassPlanePoint {
  x: number;
  y: number;
}

// One step of the path of contributions: where the taker stands after a
// question, each axis measured against its maximum over the whole quiz, and
// what that question's answer moved. The first step is the start, at the
// centre, before any question.
export interface ContributionStep extends CompassPlanePoint {
  questionNumber: number; // the place of the question in the quiz, from 1; 0 for the start
  questionId?: string; // absent for the start
  answerId?: string; // absent for the start and for a skipped question
  categoryId?: string; // the question's category; absent for the start and for a question without one
  feedsCompass: boolean; // whether the question feeds either axis of the compass
  move: CompassPlanePoint; // what the answer moved; nothing for a skip
}

// How far a category moved the taker along one axis, and towards which pole
// (start: left on the horizontal axis, down on the vertical one).
export interface CompassAxisMove {
  size: "slightly" | "clearly";
  towards: NolanPoleSide;
}

// What one category of questions did to the position, in the order of the
// quiz: an arrow from where it started to where it ended when it moved the
// position enough, a minor move below that, nothing when none of its
// questions feeds the compass.
export interface CategoryArrow {
  categoryId: string;
  kind: "arrow" | "minor" | "none";
  number: number | null; // the arrow's number, from 1 in the order of the quiz; null unless an arrow
  from: CompassPlanePoint;
  to: CompassPlanePoint;
  firstQuestionNumber: number;
  lastQuestionNumber: number;
  horizontal: CompassAxisMove | null; // null when the move along the axis is too small to name
  vertical: CompassAxisMove | null;
}

// The answers that moved the taker most along one axis, and how many more
// moved it exactly as much as the last of them.
export interface TopAnswers {
  steps: ContributionStep[];
  tiedCount: number;
}

// The part of the map a zoomed view shows: a square around a centre, half
// as wide as `half`, magnified `scale` times.
export interface CompassZoomWindow {
  centre: CompassPlanePoint;
  half: number;
  scale: number;
}

// A category's arrow as the dialog draws it: with the category's name and
// its colour.
export interface ResolvedCategoryArrow extends CategoryArrow {
  categoryName: string;
  color: string; // a CSS colour, the category's place in the quiz picks it
}

// An answer that moved the taker along an axis, as the dialog lists it.
export interface ResolvedContributionAnswer {
  questionNumber: number;
  categoryId?: string; // the question's category; absent for a question without one
  thesis: string; // the question's text
  answer: string; // the text of the taker's answer
  move: number; // signed: below 0 towards the axis's start pole
}

export interface ResolvedTopAnswers {
  answers: ResolvedContributionAnswer[];
  tiedCount: number;
}

// How the answers of a result built its compass position: the arrows of the
// categories, the window of the zoomed map, where the path ends, and the
// answers that moved the taker most along each axis.
export interface ResolvedNolanContributions {
  arrows: ResolvedCategoryArrow[];
  window: CompassZoomWindow;
  position: CompassPlanePoint;
  horizontal: ResolvedTopAnswers;
  vertical: ResolvedTopAnswers;
}

export type ResultModuleType =
  | "header"
  | "single_axis"
  | "double_axis"
  | "multi_axis"
  | "horizontal_bar"
  | "nolan_chart"
  | "archetype"
  | "traits";

export type ResultModuleColumn = "start" | "end";

// A value of a record as it is saved: a string or a whole number.
export type ResultModuleValue = string | number;

// One record for every module type, as the API sends it (the API calls it a
// result section). Its fields are what the back-end has a use for; everything
// else about the module is a value by key, in one of two lists: its settings
// and colours in `config`, its texts - its title, its description and its
// labels - in `copies`. Which list a key belongs to is the kind of its
// definition (`RESULT_MODULE_VALUE_DEFINITIONS`).
export interface ResultModule {
  id: string;
  type: ResultModuleType; // as sent
  position: number;
  column: ResultModuleColumn;
  orientationIds: string[]; // only orientations the quiz has, each once, in the author's order
  axisIds: string[]; // only axes the quiz has, each once, in the author's order
  config: Record<string, ResultModuleValue>; // by key, as saved: the keys are not interpreted here
  copies: Record<string, string>; // by key, in the language asked for, as saved
}

// A record known to be of one type.
export type ResultModuleOf<Type extends ResultModuleType> = ResultModule & {
  type: Type;
};

// A setting of a record, and a text of a record in every language it is
// written in: one entry of `config` and of `copies` as a list holds them.
export interface ResultModuleConfigPair {
  key: string;
  value: ResultModuleValue;
}

export interface OwnResultModuleCopy {
  key: string;
  value: TranslatedText;
}

// A record of a list the app keeps for a quiz the API sends none for: the
// body the API takes to create the record, with its identifier - each text
// in every language it is written in.
export interface OwnResultModule
  extends Partial<Pick<ResultModule, "column" | "orientationIds" | "axisIds">> {
  id: string;
  type: ResultModuleType;
  position: number;
  config?: ResultModuleConfigPair[];
  copies?: OwnResultModuleCopy[];
}

// The values of a record: what a key may hold is a definition, and a
// definition is of a kind.

// What a definition of each kind says beyond its kind. A definition is a
// description and holds everything a quiz editor needs to offer a control for
// its key: the kind chooses the control, the rest are its bounds or its
// choices, and `fallback` is what the key is when it is left out or holds
// anything else. A kind with no fallback has none: its key is then absent.
export interface ResultModuleValueRules {
  // A text, the same in every language.
  text: Record<never, never>;
  // A text the author writes in each language of the quiz. The API sends it
  // in one language, so it is read like a text.
  localizedText: Record<never, never>;
  // A whole number within bounds. `off` is optional: the word that stands for
  // "off" where a key has one, and what the app reads it as.
  number: {
    min: number;
    max: number;
    off?: { word: string; reads: false };
    fallback: number;
  };
  // One of a list of choices.
  choice: { choices: readonly string[]; fallback: string };
  // A colour that passes the app's colour check.
  color: Record<never, never>;
}

export type ResultModuleValueKind = keyof ResultModuleValueRules;

export type ResultModuleValueDefinition<
  Kind extends ResultModuleValueKind = ResultModuleValueKind,
> = { [Each in Kind]: { kind: Each } & ResultModuleValueRules[Each] }[Kind];

// What a saved value is read as, by the kind of its definition.
interface ResultModuleValueReadings<
  Definition extends ResultModuleValueDefinition = ResultModuleValueDefinition,
> {
  text: string | undefined;
  localizedText: string | undefined;
  number: Definition extends { kind: "number" }
    ? "off" extends keyof Definition
      ? number | false
      : number
    : never;
  choice: Definition extends { choices: readonly (infer Choice)[] }
    ? Choice
    : never;
  color: string | undefined;
}

// Reads a saved value by a definition of one kind. The value is absent when
// the record leaves the key out.
export type ResultModuleValueReader<Kind extends ResultModuleValueKind> = (
  definition: ResultModuleValueDefinition<Kind>,
  value?: ResultModuleValue,
) => ResultModuleValueReadings[Kind];

type ResultModuleValueDefinitions = typeof RESULT_MODULE_VALUE_DEFINITIONS;

export type ResultModuleKey = keyof ResultModuleValueDefinitions;

// Every key the app knows, as the app works with its value. Derived from the
// definitions: an entry there is a key here.
export type ResultModuleValues = {
  [Key in ResultModuleKey]: ResultModuleValueReadings<
    ResultModuleValueDefinitions[Key]
  >[ResultModuleValueDefinitions[Key]["kind"]];
};

// The keys a module type reads, and no other. Derived from the table of keys
// by type, one type at a time, so that a record whose type is not known has
// only the keys every type reads.
export type ResultModuleValuesOf<Type extends ResultModuleType> =
  Type extends ResultModuleType
    ? Pick<ResultModuleValues, (typeof RESULT_MODULE_KEYS)[Type][number]>
    : never;

export type ResultModuleSelection = ResultModuleValues["selection"];

export type ResultModuleGrouping = ResultModuleValues["groupBy"];

export type ResultModuleLowMatch = ResultModuleValues["lowMatch"];

// A result as its modules are resolved from it.

// An answer of a result: the question and the possible answer chosen for it.
export type ResultAnswer = ResultInputAnswer;

// What a result brings: for each orientation its points and its maximum, as
// the back-end calculated them, and the answers given.
export interface QuizResult {
  id?: string; // the result's identifier, when it is a saved result; it seeds what is drawn at random for it
  scores: Record<string, ScoreTotal>; // by orientation identifier
  answers: ResultAnswer[];
  prioritizedCategoryIds?: string[]; // the categories the taker prioritised, which weigh their questions; absent = none
}

// An axis with its two poles: the negative side as the start entry, the
// positive side as the end entry.
export interface ResolvedAxis {
  id: string;
  name?: string;
  start: ResultEntry;
  end: ResultEntry;
}

// One shown orientation of a side of a compass axis, with what it brought to
// that side. A side's value is the points of all its orientations over the
// sum of their maximums, so `pull` is the orientation's points over that sum:
// the pulls of a side add up to the side's value (hidden orientations count
// in the value but are not listed), and the coordinate of the axis is the
// pulls of its end minus the pulls of its start, over 100.
export interface CompassSideMember {
  orientation: Orientation;
  value?: number; // the taker's own score for the orientation, 0-100; absent while it has no maximum
  pull?: number; // its points over the side's maximum, 0-100; absent while the side has no maximum
}

// A compass axis: an axis with, per side, every shown orientation of that
// side. The start and end entries draw the bar as on any other axis.
export interface ResolvedCompassAxis extends ResolvedAxis {
  members?: Record<NolanPoleSide, CompassSideMember[]>; // absent = each side is known by its entry alone
}

export interface ResolvedAxisGroup {
  name?: string; // absent = the group has no name
  axes: ResolvedAxis[];
}

export interface ResolvedRankedEntry extends ResultEntry {
  isOfficial: boolean;
}

export interface ResolvedCategory {
  id: string;
  name?: string;
  entries: ResolvedRankedEntry[]; // each with its value inside the category
}

// What a module type is given. A horizontal bar has entries, or categories
// when its record groups by category.
export type ResolvedModuleContent =
  | { type: "single_axis"; entry: ResultEntry; marker: number | false }
  | {
      type: "double_axis";
      axis: ResolvedAxis;
      marker: number | false;
      axisScale?: AxisScale; // absent = proportional, on every module with axes
    }
  | {
      type: "multi_axis";
      groups: ResolvedAxisGroup[];
      marker: number | false;
      axisScale?: AxisScale;
    }
  | {
      type: "horizontal_bar";
      entries: ResolvedRankedEntry[]; // none = the selection left nothing, and the record has a text for that
      visibleRows: number;
      emptyLabel?: string;
    }
  | {
      type: "horizontal_bar";
      categories: ResolvedCategory[];
      visibleRows: number;
    }
  | {
      type: "nolan_chart";
      horizontal: ResolvedCompassAxis;
      vertical: ResolvedCompassAxis;
      labels: Record<string, string>; // by slot, as read
      colors: Record<string, string>; // by slot, as read
      axisScale?: AxisScale; // of the axes below the map; the map reads the sides' own percents
      contributions?: ResolvedNolanContributions; // absent without answers to read
      region?: CompassPlanePoint[]; // the uncertainty region of the position (getCompassRegion); absent = the standard halo
    }
  | {
      type: "archetype";
      entries: ResultEntry[];
      lowMatch: ResultModuleLowMatch;
    }
  | { type: "traits"; traits: Orientation[]; earnedIds: string[] };

interface ResolvedModuleBase {
  id: string;
  position: number;
  column: ResultModuleColumn;
  title?: string;
  description?: string;
}

export type ResolvedModule = ResolvedModuleBase & ResolvedModuleContent;

// The orientation a result is named by, with the confidence and the band it
// falls into. The band is "none" only for an orientation named below a
// partial match.
export interface HeaderResult {
  name: string;
  imageUrl?: string;
  avatar?: AvatarValue;
  color?: string;
  confidence: number;
  band: MatchBand;
}

export interface ResolvedHeader {
  orientation?: Orientation; // the highest of the header record's orientations. Absent = no match
  confidence?: number; // its value
  linkLabel?: string;
  lowMatch: ResultModuleLowMatch; // what the header does with it below a partial match
  lowMatchLabel?: string; // what it says under one it names all the same
  compareLabel?: string; // the name of the comparison with its orientations. Absent = the app's own
}

export interface ResolvedResult {
  leader?: ResultEntry; // absent = nobody leads, or the highest is below a partial match
  header?: ResolvedHeader; // absent = the quiz has no header record
  modules: ResolvedModule[]; // only the ones that can be drawn, in the order they are drawn
}

// What follows is not part of a resolved result: it is what the functions of
// `src/utils/result-modules/` hand to each other.

// What a record is resolved against: the quiz, the result, and whose result
// it is.
export interface ResolutionContext {
  survey: Survey;
  result: QuizResult;
  gender?: DeclaredGender; // chooses the form of a name and an image
  leader?: ResultEntry;
}

// Axes of the quiz that stand together, before their sides are resolved.
export interface SurveyAxisGroup {
  name?: string;
  axes: SurveyAxis[];
}

// The types that stand among the modules. The header is resolved on its own.
export type DrawnModuleType = Exclude<ResultModuleType, "header">;

// What a module of one type is given, or nothing when its record cannot be
// drawn. The record is of that type, so a resolver can ask for the keys of
// its type and for no other.
export type ModuleResolver<Type extends ResultModuleType = ResultModuleType> = (
  record: ResultModuleOf<Type>,
  context: ResolutionContext,
) => Extract<ResolvedModuleContent, { type: Type }> | undefined;

// The other side of a comparison, laid over the modules: who it is, and what
// each module of the quiz is given for their result.
export interface ModulesComparison {
  orientation: Orientation;
  modules: ResolvedModule[]; // resolved from the other result as the modules that are drawn are. A module with none here is drawn with no overlay
}

// What the editor puts around a module card in place of the card's own head:
// the module drawn as a taker sees it, framed for composing. Absent on the
// result screen.
export interface ModuleFrame {
  handle?: ReactNode; // before the title: the grip that moves the module
  title?: ReactNode; // in place of the module's own title: the field that edits it
  actions: ReactNode; // in place of statistics and information: the settings
  notice?: ReactNode; // under the head: what the module is missing
  isSelected: boolean; // its settings are open
}
