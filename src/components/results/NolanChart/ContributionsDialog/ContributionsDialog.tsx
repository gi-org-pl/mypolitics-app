import { Button, Modal } from "@gi-org-pl/athena";
import { Plural, useLingui } from "@lingui/react/macro";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import type { ResolvedTopAnswers } from "@/types/results";

import { CategoryStops } from "./CategoryStops/CategoryStops";
import type { ContributionsDialogProps } from "./ContributionsDialog.types";
import { ContributionsMap } from "./ContributionsMap/ContributionsMap";
import { TopAnswerCard } from "./TopAnswerCard/TopAnswerCard";
import { useArrowMoves } from "./utils/useArrowMoves";

const toHeading = (name: string): string =>
  name.charAt(0).toLocaleUpperCase() + name.slice(1);

// How the answers built the result's position on the compass, in the dialog
// the module's information opens in: the map zoomed to the movement with one
// arrow per category, a line per category, and the answers that moved the
// taker most along each axis. Closing the dialog hands the focus back to
// the action that opened it.
export const ContributionsDialog = ({
  contributions,
  horizontalName,
  verticalName,
  quadrants,
  isOpen,
  onClose,
}: ContributionsDialogProps) => {
  const { t } = useLingui();
  const toMoves = useArrowMoves();
  const arrowLines = contributions.arrows
    .filter(({ kind }) => kind === "arrow")
    .map(
      (arrow) => t`${arrow.number}. ${arrow.categoryName}: ${toMoves(arrow)}.`,
    );
  const mapDescription =
    arrowLines.length > 0
      ? arrowLines.join(" ")
      : t`Odpowiedzi prawie nie przesunęły pozycji.`;
  const axes: ["horizontal" | "vertical", string, ResolvedTopAnswers][] = [
    ["horizontal", horizontalName, contributions.horizontal],
    ["vertical", verticalName, contributions.vertical],
  ];
  const hasAnswers = axes.some(([, , top]) => top.answers.length > 0);

  return (
    <DialogPortal>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        className={INFO_DIALOG_CLASS_NAME}
        title={
          <span className={INFO_DIALOG_TITLE_CLASS_NAME}>
            {t`Jak doszedłeś do wyniku`}
          </span>
        }
        actions={
          <Button
            type="primary"
            variant="primary"
            onClick={onClose}
            className={TALL_BUTTON_CLASS_NAME}
          >
            {t`Zamknij`}
          </Button>
        }
      >
        <div className="flex w-full min-w-0 flex-col gap-4">
          <ContributionsMap
            zoomWindow={contributions.window}
            arrows={contributions.arrows}
            position={contributions.position}
            quadrants={quadrants}
            description={mapDescription}
          />
          <CategoryStops arrows={contributions.arrows} />
          {hasAnswers && (
            <>
              <hr className="-mx-[23px] border-gi-ash" />
              <h3 className="text-base leading-5 font-bold text-gi-primary">
                {t`Odpowiedzi, które przesunęły Cię najbardziej`}
              </h3>
              {axes.map(
                ([axis, name, top]) =>
                  top.answers.length > 0 && (
                    <div key={axis} className="flex flex-col gap-2">
                      <h4 className="text-xs leading-4 font-normal text-gi-dark-gray">
                        {toHeading(name)}
                      </h4>
                      <ul className="flex flex-col gap-2">
                        {top.answers.map((answer) => (
                          <li key={answer.questionNumber}>
                            <TopAnswerCard answer={answer} axis={axis} />
                          </li>
                        ))}
                      </ul>
                      {top.tiedCount > 0 && (
                        <p className="text-xs leading-4 text-gi-dark-gray">
                          <Plural
                            value={top.tiedCount}
                            one="i jeszcze # odpowiedź o tej samej sile"
                            few="i jeszcze # odpowiedzi o tej samej sile"
                            many="i jeszcze # odpowiedzi o tej samej sile"
                            other="i jeszcze # odpowiedzi o tej samej sile"
                          />
                        </p>
                      )}
                    </div>
                  ),
              )}
            </>
          )}
        </div>
      </Modal>
    </DialogPortal>
  );
};
