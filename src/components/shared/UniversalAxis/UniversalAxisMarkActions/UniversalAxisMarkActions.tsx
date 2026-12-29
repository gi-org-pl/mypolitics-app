import { FOCUS_CLASS_NAME } from "@/constants/focus";

import type { UniversalAxisMarkActionsProps } from "./UniversalAxisMarkActions.types";

// The marks at the ends of a bar as buttons with an action their owner gives,
// in place of the cards of their orientations: the compass explains a side
// of its axis instead. Each button lies over its mark and draws nothing but
// its focus outline, as the details marks do, and is pressed 6 px around it
// as well; a side without an action or without a mark has no button.
export const UniversalAxisMarkActions = ({
  actions,
  hasStart,
  hasEnd,
}: UniversalAxisMarkActionsProps) =>
  (["start", "end"] as const).map((side) => {
    const action = actions[side];
    const hasMark = side === "start" ? hasStart : hasEnd;

    return (
      action &&
      hasMark && (
        <button
          key={side}
          type="button"
          data-testid={`universal-axis-action-${side}`}
          aria-label={action.label}
          aria-haspopup={action.opensDialog === false ? undefined : "dialog"}
          onClick={action.onClick}
          className={`absolute top-0 ${side === "start" ? "left-0" : "right-0"} size-8 cursor-pointer rounded-full before:absolute before:-inset-1.5 before:content-[''] ${FOCUS_CLASS_NAME}`}
        />
      )
    );
  });
