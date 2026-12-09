import { CLOTHING_SWATCHES } from "@/constants/avatar/avatarColors";
import { shadeColor } from "@/utils/color/shadeColor";

const PAINT_TOKEN = /\{(\w+)(?:\*([\d.]+))?\}/g;

// A drawing's markup with its paint tokens filled in: "{skin}" is the
// avatar's paint of that name, else the clothing swatch of that id
// ("{black}"); "{clothing*0.82}" is that colour shaded by the factor. A
// paint nobody sets is drawn as nothing ("none").
export const fillAvatarPaints = (
  markup: string,
  paints: Readonly<Record<string, string>>,
) =>
  markup.replaceAll(PAINT_TOKEN, (_, name: string, factor?: string) => {
    const color = Object.hasOwn(paints, name)
      ? paints[name]
      : Object.hasOwn(CLOTHING_SWATCHES, name)
        ? CLOTHING_SWATCHES[name].base
        : undefined;

    if (color === undefined) return "none";

    return factor === undefined ? color : shadeColor(color, Number(factor));
  });
