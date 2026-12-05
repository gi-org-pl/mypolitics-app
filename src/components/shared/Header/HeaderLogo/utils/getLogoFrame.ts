import { LOGO_REST_PIECES, LOGO_ROWS } from "../HeaderLogo.constants";
import type { LogoPiece } from "../HeaderLogo.types";
import { getLogoFillBlend } from "./getLogoFillBlend";
import { getLogoPiecePath } from "./getLogoPiecePath";
import { getLogoRowState } from "./getLogoRowState";

// The pieces of the sign a given time after the animation started, in the
// order and with the identifiers they have at rest. A piece between its two
// colours is filled with their blend, and keeps the class of the nearer one.
export const getLogoFrame = (elapsedMs: number): LogoPiece[] =>
  LOGO_REST_PIECES.map(({ id, row, side }) => {
    const { gapStart, quizShare } = getLogoRowState(row, elapsedMs);
    const { top, fillClassNames } = LOGO_ROWS[row];
    const blueClassName = fillClassNames.blue[side];
    const quizClassName = fillClassNames.quiz[side];

    return {
      id,
      d: getLogoPiecePath({ side, top, gapStart }),
      fillClassName: quizShare >= 0.5 ? quizClassName : blueClassName,
      fill: getLogoFillBlend({
        fromClassName: blueClassName,
        toClassName: quizClassName,
        share: quizShare,
      }),
    };
  });
