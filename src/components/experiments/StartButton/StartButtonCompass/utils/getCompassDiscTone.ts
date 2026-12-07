import type {
  StartButtonShape,
  StartButtonSurface,
} from "../../StartButton.types";
import type { CompassDiscTone } from "../StartButtonCompass.types";

// The round button is the disc, so the disc has the button's colour: white
// on a dark surface, teal on a light one. The pill carries a disc in its
// colours swapped.
export const getCompassDiscTone = (
  shape: StartButtonShape,
  surface: StartButtonSurface,
): CompassDiscTone => {
  const isButtonWhite = surface === "dark";
  const isDiscWhite = shape === "round" ? isButtonWhite : !isButtonWhite;

  return isDiscWhite ? "white" : "teal";
};
