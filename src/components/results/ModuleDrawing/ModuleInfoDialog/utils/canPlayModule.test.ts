import { describe, expect, it } from "vitest";

import type { ResolvedModule, ResultEntry } from "@/types/results";
import {
  SCENE_ARCHETYPE,
  SCENE_AXIS,
  SCENE_COMPASS,
  SCENE_MULTI_AXIS,
  SCENE_RANKING,
  SCENE_SINGLE_AXIS,
  SCENE_TRAITS,
} from "@/utils/module-scene/sceneModules.fixtures";

import { canPlayModule } from "./canPlayModule";

const strip = <Entry extends ResultEntry>(entry: Entry): Entry => ({
  ...entry,
  value: undefined,
});

const [FIRST_GROUP, ...OTHER_GROUPS] = SCENE_MULTI_AXIS.groups;
const [FIRST_ENTRY, ...OTHER_ENTRIES] = SCENE_ARCHETYPE.entries;

const stripGroup = (group: typeof FIRST_GROUP) => ({
  ...group,
  axes: group.axes.map((axis) => ({ ...axis, start: strip(axis.start) })),
});

const WITHOUT_VALUES: ResolvedModule[] = [
  {
    ...SCENE_COMPASS,
    vertical: {
      ...SCENE_COMPASS.vertical,
      end: { ...SCENE_COMPASS.vertical.end, value: undefined },
    },
  },
  {
    ...SCENE_AXIS,
    axis: { ...SCENE_AXIS.axis, end: strip(SCENE_AXIS.axis.end) },
  },
  { ...SCENE_ARCHETYPE, entries: SCENE_ARCHETYPE.entries.map(strip) },
  { ...SCENE_RANKING, entries: SCENE_RANKING.entries.map(strip) },
  { ...SCENE_SINGLE_AXIS, entry: strip(SCENE_SINGLE_AXIS.entry) },
  { ...SCENE_TRAITS, traits: [] },
  { ...SCENE_TRAITS, earnedIds: undefined },
  { ...SCENE_MULTI_AXIS, groups: SCENE_MULTI_AXIS.groups.map(stripGroup) },
];

describe("canPlayModule", () => {
  describe("given a module with the values of the person", () => {
    it.each<ResolvedModule>([
      SCENE_COMPASS,
      SCENE_AXIS,
      SCENE_ARCHETYPE,
      SCENE_RANKING,
      SCENE_SINGLE_AXIS,
      SCENE_TRAITS,
      SCENE_MULTI_AXIS,
    ])("can be played: $type", (module) => {
      expect(canPlayModule(module)).toBe(true);
    });
  });

  describe("given a module without them", () => {
    it.each(WITHOUT_VALUES)("cannot be played: $type", (module) => {
      expect(canPlayModule(module)).toBe(false);
    });
  });

  describe("given a module in which only some have a value", () => {
    it.each<ResolvedModule>([
      {
        ...SCENE_ARCHETYPE,
        entries: [FIRST_ENTRY, ...OTHER_ENTRIES.map(strip)],
      },
      {
        ...SCENE_MULTI_AXIS,
        groups: [FIRST_GROUP, ...OTHER_GROUPS.map(stripGroup)],
      },
    ])("can be played with those: $type", (module) => {
      expect(canPlayModule(module)).toBe(true);
    });
  });
});
