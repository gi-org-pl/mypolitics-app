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
