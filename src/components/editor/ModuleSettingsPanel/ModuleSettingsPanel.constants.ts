import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { ResultModuleType } from "@/types/results";

// A field of a module's settings: a key of the results configuration, or
// what the module points at, or a button.
export type ModuleSettingsFieldId =
  | "orientations" // by kind or one by one
  | "orientation" // exactly one
  | "axis" // exactly one
  | "axes" // a list
  | "compass" // the compass's own settings
  | "editAxes"
  | "lowMatch"
  | "selection"
  | "groupBy"
  | "axisScale"
  | "visibleRows"
  | "marker"
  | "label.link"
  | "label.empty"
  | "description";

// The fields of each module type, in the order the panel shows them. The
// title of a module is typed in place on the canvas, not here.
export const MODULE_SETTINGS_FIELDS: Record<
  ResultModuleType,
  readonly ModuleSettingsFieldId[]
> = {
  header: ["orientations", "lowMatch", "label.link", "description"],
  single_axis: ["orientation", "marker", "description"],
  double_axis: ["axis", "editAxes", "axisScale", "marker", "description"],
  multi_axis: [
    "axes",
    "groupBy",
    "axisScale",
    "marker",
    "editAxes",
    "description",
  ],
  horizontal_bar: [
    "orientations",
    "selection",
    "groupBy",
    "visibleRows",
    "label.empty",
    "description",
  ],
  nolan_chart: ["compass", "editAxes", "axisScale", "description"],
  archetype: ["orientations", "lowMatch", "description"],
  traits: ["orientations", "description"],
};

// The keys whose value is one of a few choices: the field's label and the
// name of each choice.
export const MODULE_CHOICE_FIELDS = {
  lowMatch: {
    label: msg`Słaby wynik`,
    choices: { no_match: msg`Brak dopasowania`, named: msg`Pokaż lidera` },
  },
  selection: {
    label: msg`Wybór`,
    choices: {
      all: msg`Wszystkie`,
      linked_to_leader: msg`Powiązane z liderem`,
    },
  },
  groupBy: {
    label: msg`Grupuj`,
    choices: { none: msg`Bez grup`, category: msg`Kategoriami` },
  },
  axisScale: {
    label: msg`Procenty stron`,
    choices: { proportional: msg`Razem 100%`, separate: msg`Każda osobno` },
  },
} as const satisfies Record<
  string,
  { label: MessageDescriptor; choices: Record<string, MessageDescriptor> }
>;

// The label of the orientations a module shows, by what they are to it.
export const MODULE_ORIENTATIONS_LABELS: Partial<
  Record<ResultModuleType, MessageDescriptor>
> = {
  archetype: msg`Archetypy`,
  traits: msg`Cechy`,
};
