import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

export const SAFE_COLOR_PATTERN =
  /^(#[\da-f]{3,4}|#[\da-f]{6}|#[\da-f]{8}|(rgba?|hsla?|hwb|lab|lch|oklab|oklch)\((?:[\d\s.,%/+-]|deg|g?rad|turn|none)*\))$/i;

export const WHITE_COLOR_PATTERN = /^#(?:f{3,4}|f{6}|f{8})$/i;

// The palette of an orientation's colour, as the editor's colour choice
// offers it (the V8 frame "Popover / Kolor": a light, a middle and a dark row
// of 13 hues, then 6 neutrals). The editor saves a colour as its id - id n is
// `ORIENTATION_PALETTE[n - 1]` - so a quiz follows the palette if a colour is
// refined. Ids are only ever appended: a colour once given keeps its id, and
// a colour taken out of the choice stays here.
export const ORIENTATION_PALETTE: readonly string[] = [
  "#CC6F6F",
  "#CC8B6F",
  "#CCA16F",
  "#CCB86F",
  "#9ECC6F",
  "#6FCC7E",
  "#6FCCBB",
  "#6FB0CC",
  "#6F94CC",
  "#776FCC",
  "#A36FCC",
  "#CC6FC3",
  "#CC6F96",
  "#B24C4C",
  "#B26B4C",
  "#B2834C",
  "#B29C4C",
  "#7FB24C",
  "#4CB25C",
  "#4CB2A0",
  "#4C93B2",
  "#4C75B2",
  "#544CB2",
  "#854CB2",
  "#B24CA8",
  "#B24C77",
  "#8D4848",
  "#8D5D48",
  "#8D6D48",
  "#8D7E48",
  "#6B8D48",
  "#488D53",
  "#488D81",
  "#48788D",
  "#48648D",
  "#4E488D",
  "#6F488D",
  "#8D4886",
  "#8D4865",
  "#324C52",
  "#577590",
  "#6D6875",
  "#8D99AE",
  "#8A6D3B",
  "#A57221",
];

// A palette id as an orientation's colour holds it: a whole number from 1,
// written as a number or as text.
export const PALETTE_ID_PATTERN = /^[1-9]\d*$/;

// The names of the palette's colours, in the order of `ORIENTATION_PALETTE`:
// the field that shows the chosen colour names it, and each swatch of the
// choice has its name as its accessible name.
export const ORIENTATION_PALETTE_NAMES: readonly MessageDescriptor[] = [
  msg`Jasny czerwony`,
  msg`Jasny ceglasty`,
  msg`Jasny pomarańczowy`,
  msg`Jasny musztardowy`,
  msg`Jasny limonkowy`,
  msg`Jasny zielony`,
  msg`Jasny morski`,
  msg`Jasny błękitny`,
  msg`Jasny niebieski`,
  msg`Jasny indygo`,
  msg`Jasny fioletowy`,
  msg`Jasny purpurowy`,
  msg`Jasny malinowy`,
  msg`Czerwony`,
  msg`Ceglasty`,
  msg`Pomarańczowy`,
  msg`Musztardowy`,
  msg`Limonkowy`,
  msg`Zielony`,
  msg`Morski`,
  msg`Błękitny`,
  msg`Niebieski`,
  msg`Indygo`,
  msg`Fioletowy`,
  msg`Purpurowy`,
  msg`Malinowy`,
  msg`Ciemny czerwony`,
  msg`Ciemny ceglasty`,
  msg`Ciemny pomarańczowy`,
  msg`Ciemny musztardowy`,
  msg`Ciemny limonkowy`,
  msg`Ciemny zielony`,
  msg`Ciemny morski`,
  msg`Ciemny błękitny`,
  msg`Ciemny niebieski`,
  msg`Ciemny indygo`,
  msg`Ciemny fioletowy`,
  msg`Ciemny purpurowy`,
  msg`Ciemny malinowy`,
  msg`Grafitowy`,
  msg`Stalowy`,
  msg`Szary`,
  msg`Popielaty`,
  msg`Brązowy`,
  msg`Bursztynowy`,
];

// The order in which a new orientation gets its colour: the first one no
// orientation of the quiz has yet - the middle row first, then the dark and
// the light row, then the neutrals. Palette ids.
export const ORIENTATION_COLOR_ORDER: readonly number[] = [
  ...Array.from({ length: 13 }, (_, index) => 14 + index),
  ...Array.from({ length: 13 }, (_, index) => 27 + index),
  ...Array.from({ length: 13 }, (_, index) => 1 + index),
  ...Array.from({ length: 6 }, (_, index) => 40 + index),
];
