import { useLingui } from "@lingui/react/macro";

import {
  AGREEMENT_LEVEL_CLASS_NAMES,
  NO_AGREEMENT_LEVEL_CLASS_NAME,
} from "@/constants/comparison";
import { FOCUS_CLASS_NAME } from "@/constants/focus";

import type { MatrixCellProps } from "./MatrixCell.types";

// One pair of the matrix: their score on the tint of its step, named with
// both people for assistive technology. With a handler it is the control
// that opens the comparison of the two.
export const MatrixCell = ({
  cell,
  firstName,
  secondName,
  onOpen,
}: MatrixCellProps) => {
  const { t } = useLingui();
  const { score, level } = cell;
  const label =
    score === undefined
      ? t`${firstName} i ${secondName}: brak wyniku`
      : t`${firstName} i ${secondName}: ${score}%`;
  const className = `flex h-10 w-full items-center justify-center rounded-lg text-sm leading-4 font-bold text-gi-primary ${level ? AGREEMENT_LEVEL_CLASS_NAMES[level] : NO_AGREEMENT_LEVEL_CLASS_NAME}`;
  const content = (
    <>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true">{score === undefined ? "" : `${score}%`}</span>
    </>
  );

  return (
    <td data-testid="pair-matrix-cell">
      {onOpen ? (
        <button
          type="button"
          className={`${className} cursor-pointer hover:brightness-95 ${FOCUS_CLASS_NAME}`}
          onClick={onOpen}
        >
          {content}
        </button>
      ) : (
        <span className={className}>{content}</span>
      )}
    </td>
  );
};
