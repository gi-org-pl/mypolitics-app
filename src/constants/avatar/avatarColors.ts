import type { AvatarColorSlot, AvatarSwatch } from "@/types/avatar";

// The swatches of the avatar system: light skin tones with their shade, hair
// colours with the colour of the brows, and the colours of clothing.
export const SKIN_SWATCHES: Readonly<Record<string, AvatarSwatch>> = {
  skin1: { base: "#FCE6D6", shade: "#EDCBB4" },
  skin2: { base: "#F8DAC5", shade: "#E8C0A6" },
  skin3: { base: "#F3CEB4", shade: "#E2B497" },
  skin4: { base: "#EEC5A7", shade: "#DBA987" },
  skin5: { base: "#E9BA98", shade: "#D49E7A" },
};

export const HAIR_SWATCHES: Readonly<Record<string, AvatarSwatch>> = {
  platinum: { base: "#EAD6A2", shade: "#B8995E" },
  blonde: { base: "#D8AF66", shade: "#A27A3E" },
  darkBlonde: { base: "#B98F55", shade: "#8A6334" },
  lightBrown: { base: "#94663F", shade: "#6A4528" },
  brown: { base: "#653F26", shade: "#4A2C19" },
  dark: { base: "#3A2719", shade: "#2A1C12" },
  salt: { base: "#8E8679", shade: "#5F574C" },
  grey: { base: "#B9B6AE", shade: "#8B877E" },
};

export const CLOTHING_SWATCHES: Readonly<Record<string, AvatarSwatch>> = {
  white: { base: "#FFFFFF" },
  cream: { base: "#F2E9D8" },
  beige: { base: "#DCC69A" },
  sand: { base: "#C8B283" },
  khaki: { base: "#BFA674" },
  khakiDark: { base: "#A89060" },
  olive: { base: "#66693A" },
  oliveDark: { base: "#4E5129" },
  greenTee: { base: "#2E8A52" },
  lightBlue: { base: "#9CBCEB" },
  blueTee: { base: "#2A5DB6" },
  navy: { base: "#24364F" },
  slate: { base: "#3A4452" },
  black: { base: "#1E2427" },
  dash: { base: "#D3D9DA" },
  yellow: { base: "#FFCC1F" },
  gold: { base: "#E9A825" },
  turquoise: { base: "#2BB3B1" },
  athRed: { base: "#E43235" },
};

const FIGURE = ["01"] as const;

// The colours of the figure by slot. Swatches are always the last section
// of a tab. A slot of style 01 only: the silhouette (04) is drawn in the
// disc colour, the emblem (05) has no figure.
export const AVATAR_COLOR_SLOTS: Readonly<Record<string, AvatarColorSlot>> = {
  skin: { tab: "skin", styles: FIGURE, swatches: SKIN_SWATCHES },
  hair: { tab: "hair", styles: FIGURE, swatches: HAIR_SWATCHES },
  facialHair: { tab: "facialHair", styles: FIGURE, swatches: HAIR_SWATCHES },
  clothing: { tab: "top", styles: FIGURE, swatches: CLOTHING_SWATCHES },
  clothingInner: { tab: "top", styles: FIGURE, swatches: CLOTHING_SWATCHES },
  collar: { tab: "top", styles: FIGURE, swatches: CLOTHING_SWATCHES },
  trim: { tab: "top", styles: FIGURE, swatches: CLOTHING_SWATCHES },
  neck: { tab: "neck", styles: FIGURE, swatches: CLOTHING_SWATCHES },
  earrings: { tab: "earrings", styles: FIGURE, swatches: CLOTHING_SWATCHES },
};
