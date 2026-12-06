import type { MessageDescriptor } from "@lingui/core";

export type AvatarStyle = "01" | "04" | "05"; // the figure, the silhouette, the emblem
export type AvatarPreset = "m" | "f"; // the starting point of the parts: male or female

// An orientation's avatar as the app draws it: its style, its symbol, and
// its parts and colours by slot name ("face" -> "oval", "hair" -> "brown").
// A new part or colour is one more slot in the tables, never a new field.
export interface AvatarConfig {
  style: AvatarStyle;
  symbol: string;
  preset: AvatarPreset;
  parts: Record<string, string>;
  colors: Record<string, string>;
}

// A part of the figure: which styles draw it, for which preset, the ids it
// may take, and whether it may be left out (glasses, a tie).
export interface AvatarPartSlot {
  tab: string; // the tab of the part editor it is chosen in
  styles: readonly AvatarStyle[];
  presets: readonly AvatarPreset[];
  options: readonly string[];
  optional?: boolean;
}

// A colour of the figure: its tab, its styles and the swatches it may take.
export interface AvatarColorSlot {
  tab: string;
  styles: readonly AvatarStyle[];
  swatches: Readonly<Record<string, AvatarSwatch>>;
}

export interface AvatarSwatch {
  base: string;
  shade?: string; // the darker tone of skin, the brows of a hair colour
}

export interface AvatarSymbolCategory {
  id: string;
  label: MessageDescriptor;
  symbols: readonly string[];
}

// One layer of a part's drawing: SVG markup with paint tokens, drawn only
// when the avatar sets the paint `when` names, or only when it does not set
// the paint `unless` names (a blazer shows its collar or a V neck).
export interface AvatarLayer {
  markup: string;
  when?: string;
  unless?: string;
}

// The drawing of one part. `defaults` gives a paint the avatar does not set
// (a tie is black unless coloured). The flags belong to one kind of part
// each: hair at the back that leaves the ears visible, facial hair that is
// not drawn on a silhouette or that covers the mouth with a drawing of its
// own, a top whose pattern is clipped to the body.
export interface AvatarPartDrawing {
  layers: readonly AvatarLayer[];
  defaults?: Readonly<Record<string, string>>;
  showsEars?: boolean;
  inSilhouette?: boolean;
  mouth?: string;
  clipsBody?: boolean;
}

// What a symbol puts on the figure of style 01, per preset: a chest piece,
// or neckwear with its colour (a swatch id).
export interface AvatarSymbolOutfit {
  chest?: string;
  neck?: { part: string; color?: string };
}

// One key of a kind of the avatar string: the avatar field it sets
// ("style", "preset", "symbol", "part.<slot>", "color.<slot>", "emoji") and,
// for a field of ids, its values - value n is `values[n - 1]`. Values are
// only ever appended: a number once given keeps its meaning for good.
export interface AvatarRegistryKey {
  field: string;
  values?: readonly string[];
}

// A kind of avatar the string can describe, with its keys by number.
export interface AvatarRegistryKind {
  name: string;
  keys: Readonly<Record<number, AvatarRegistryKey>>;
}

// An orientation's avatar as the string carries it: an emoji, or a drawing
// from the avatar system (a person of style 01 or 04, a symbol of style 05).
export type AvatarValue =
  | { kind: "emoji"; emoji: string }
  | { kind: "drawing"; config: AvatarConfig };
