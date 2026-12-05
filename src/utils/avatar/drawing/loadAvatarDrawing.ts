import type { AvatarConfig, AvatarStyle } from "@/types/avatar";

type DrawStyle = (config: AvatarConfig, disc: string) => string;

// Each style's part library is a chunk of its own, loaded when the first
// avatar of that style is drawn.
const STYLES: Readonly<Record<AvatarStyle, () => Promise<DrawStyle>>> = {
  "01": () =>
    import("./drawAvatarStyle01").then((each) => each.drawAvatarStyle01),
  "04": () =>
    import("./drawAvatarStyle04").then((each) => each.drawAvatarStyle04),
  "05": () =>
    import("./drawAvatarStyle05").then((each) => each.drawAvatarStyle05),
};
// Enough for every avatar of a quiz and the thumbnails of the editor; the
// oldest drawing goes first.
const MAX_DRAWINGS = 500;

const loaded = new Map<AvatarStyle, DrawStyle>();
const drawings = new Map<string, string>();
const pending = new Map<string, Promise<string>>();

const sorted = (values: Readonly<Record<string, string>>) =>
  Object.entries(values).sort(([a], [b]) => a.localeCompare(b));

// An avatar drawn as SVG markup on a disc of the given colour (6 hex
// digits), memoised by its keys: the markup at once when it has been drawn
// or its style is loaded, else a promise of it - one per avatar, however
// often it is asked for. An unknown style draws as 05.
export const loadAvatarDrawing = (
  config: AvatarConfig,
  disc: string,
): string | Promise<string> => {
  const style: AvatarStyle = Object.hasOwn(STYLES, config.style)
    ? config.style
    : "05";
  const key = JSON.stringify([
    disc,
    style,
    config.symbol,
    config.preset,
    sorted(config.parts),
    sorted(config.colors),
  ]);
  const drawn = drawings.get(key);

  if (drawn !== undefined) return drawn;
  const draw = (drawStyle: DrawStyle) => {
    const markup = drawStyle({ ...config, style }, disc);

    if (drawings.size >= MAX_DRAWINGS) {
      drawings.delete(drawings.keys().next().value as string);
    }
    drawings.set(key, markup);

    return markup;
  };
  const drawStyle = loaded.get(style);

  if (drawStyle !== undefined) return draw(drawStyle);
  const waiting =
    pending.get(key) ??
    STYLES[style]().then((each) => {
      loaded.set(style, each);
      pending.delete(key);

      return draw(each);
    });

  pending.set(key, waiting);

  return waiting;
};
