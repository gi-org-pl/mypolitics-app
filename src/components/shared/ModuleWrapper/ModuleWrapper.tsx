import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { Fragment, type ReactNode, useContext } from "react";

import infoIcon from "@/assets/icons/info.svg";
import statisticsIcon from "@/assets/icons/statistics.svg";
import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import { ModuleFrameContext } from "@/utils/result-modules/moduleFrameContext";

import type { ModuleWrapperProps } from "./ModuleWrapper.types";

// The touch areas of the actions reach half way into the gaps between them,
// and a little further out at both ends of the row.
const FIRST_TOUCH_AREA_CLASS_NAME = "before:-left-2 before:-right-1";
const INNER_TOUCH_AREA_CLASS_NAME = "before:-left-1 before:-right-1";
const LAST_TOUCH_AREA_CLASS_NAME = "before:-left-1 before:-right-2";

const TOUCH_AREA_CLASS_NAME =
  "relative before:absolute before:-inset-y-1.5 before:content-['']";

const toSingleLine = (text?: string): string =>
  text?.replace(/\s+/g, " ").trim() ?? "";

const isEmptyNode = (node: ReactNode): boolean =>
  node === null ||
  node === undefined ||
  typeof node === "boolean" ||
  node === "";

const renderAction = (
  name: string,
  icon: string,
  touchAreaClassName: string,
  onClick: () => void,
) => (
  <Button
    type="ghost"
    variant="primary"
    size="small"
    isIconButton
    aria-label={name}
    className={`${TOUCH_AREA_CLASS_NAME} ${touchAreaClassName}`}
    onClick={() => onClick()}
  >
    <img src={icon} alt="" />
  </Button>
);

// The card of a result module: its title and actions over its body. When
// the body changes its height - a list that unfolds, a view that takes the
// place of another - the card follows smoothly (`AnimatedHeight`). The box
// that moves reaches the edges and the foot of the card, so that a part of
// the body drawn to the edges (a control at the foot) is never cut while it
// moves.
//
// In the editor (`ModuleFrameContext`) the head is the editor's: the grip
// before the title, the title field in place of the title, the settings in
// place of the actions, and what the module is missing under it; the card
// is outlined while its settings are open.
export const ModuleWrapper = ({
  title,
  ariaLabel,
  actions = [],
  onStatsClick,
  onInfoClick,
  children,
}: ModuleWrapperProps) => {
  const { t } = useLingui();
  const frame = useContext(ModuleFrameContext);

  const textTitle = typeof title === "string" ? toSingleLine(title) : "";
  const hasTextTitle = textTitle !== "";
  const hasComponentTitle = typeof title !== "string" && !isEmptyNode(title);
  const hasActions = Boolean(
    frame || actions.length > 0 || onStatsClick || onInfoClick,
  );
  const hasHeader = hasTextTitle || hasComponentTitle || hasActions;
  const hasBody = !isEmptyNode(children);

  const name = hasTextTitle ? textTitle : toSingleLine(ariaLabel);
  const statsName = name ? t`Statystyki: ${name}` : t`Statystyki`;
  const infoName = name ? t`Informacje: ${name}` : t`Informacje`;

  return (
    <section
      aria-label={name || undefined}
      className={`flex w-full min-w-0 flex-col gap-4 rounded-2xl bg-white p-4 ring-inset ${frame?.isSelected ? "ring-2 ring-gi-primary" : "ring-1 ring-gi-ash"}`}
    >
      {hasHeader && (
        <>
          <div
            className={`flex h-8 items-center ${frame ? "-ms-2 gap-2" : "gap-4"}`}
          >
            {frame?.handle}
            {frame?.title}
            {!frame?.title && hasTextTitle && (
              <h2 className="h-8 min-w-0 flex-1 truncate rounded-lg border border-gi-ash px-4 text-center text-base leading-[30px] font-bold text-gi-primary">
                {textTitle}
              </h2>
            )}
            {!frame?.title && hasComponentTitle && (
              <div
                data-testid="module-wrapper-title-slot"
                className="grid h-8 min-w-0 flex-1 overflow-hidden"
              >
                {title}
              </div>
            )}
            {frame && (
              <div className="ml-auto flex shrink-0 gap-2">{frame.actions}</div>
            )}
            {!frame && hasActions && (
              <div className="ml-auto flex shrink-0 gap-2">
                {[
                  ...actions,
                  ...(onStatsClick
                    ? [
                        {
                          name: statsName,
                          icon: statisticsIcon,
                          onClick: onStatsClick,
                        },
                      ]
                    : []),
                  ...(onInfoClick
                    ? [{ name: infoName, icon: infoIcon, onClick: onInfoClick }]
                    : []),
                ].map((action, index, all) => (
                  <Fragment key={action.name}>
                    {renderAction(
                      action.name,
                      action.icon,
                      index === all.length - 1
                        ? LAST_TOUCH_AREA_CLASS_NAME
                        : index === 0
                          ? FIRST_TOUCH_AREA_CLASS_NAME
                          : INNER_TOUCH_AREA_CLASS_NAME,
                      action.onClick,
                    )}
                  </Fragment>
                ))}
              </div>
            )}
          </div>
          {frame?.notice && <div className="-mx-4 -mb-4">{frame.notice}</div>}
          {hasBody && <hr className="-mx-4 -mb-px border-gi-ash" />}
        </>
      )}
      {hasBody && (
        <div data-testid="module-wrapper-body" className="-mx-4 -mb-4">
          <AnimatedHeight>
            <div className="min-w-0 px-4 pb-4 wrap-break-word">{children}</div>
          </AnimatedHeight>
        </div>
      )}
    </section>
  );
};
