import { Button, Modal } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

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
import { TopAnswersGroup } from "./TopAnswersGroup/TopAnswersGroup";
import { useContributionsDescription } from "./utils/useContributionsDescription";

// How the answers built the result's position on the compass, in the dialog
// the module's information opens in: the map zoomed to the movement and the
// region of the result, with one arrow per category, a line per category, and the answers that moved the
// taker most along each axis. Closing the dialog hands the focus back to
// the action that opened it.
export const ContributionsDialog = ({
  contributions,
  horizontalName,
  verticalName,
  quadrants,
  region,
  isOpen,
  onClose,
}: ContributionsDialogProps) => {
  const { t } = useLingui();
  const mapDescription = useContributionsDescription(contributions.arrows);
  const axes: ["horizontal" | "vertical", string, ResolvedTopAnswers][] = [
    ["horizontal", horizontalName, contributions.horizontal],
    ["vertical", verticalName, contributions.vertical],
  ];
  const hasAnswers = axes.some(([, , top]) => top.answers.length > 0);

  return (
    <DialogPortal>
      <Modal
        closeLabel={t`Zamknij okno`}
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
            region={region}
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
                    <TopAnswersGroup
                      key={axis}
                      axis={axis}
                      name={name}
                      top={top}
                    />
                  ),
              )}
            </>
          )}
        </div>
      </Modal>
    </DialogPortal>
  );
};
