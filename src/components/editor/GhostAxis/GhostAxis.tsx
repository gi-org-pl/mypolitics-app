import { useLingui } from "@lingui/react/macro";

import { OUTLINE_AXIS_ID } from "@/constants/editor";
import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";

import { AxisTrack } from "../AxisTrack/AxisTrack";
import { AxisTypeSelect } from "../AxisTypeSelect/AxisTypeSelect";
import type { GhostAxisProps } from "./GhostAxis.types";
import { GhostAxisTitle } from "./GhostAxisTitle/GhostAxisTitle";

const NO_ORIENTATIONS = { start: [], end: [] };

// The outline axis, always the last item of Osie: a dashed title "Nowa oś",
// the type icons dimmed and a dashed track with two empty ends. Typing a
// title, picking a type, or dropping or picking an orientation at an end
// creates a regular axis - or one of the picked type - with that input; the
// list then shows a fresh outline below it. Nothing else is needed to add an
// axis.
export const GhostAxis = ({ orientationGroups, onCreate }: GhostAxisProps) => {
  const { t } = useLingui();
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const name = t`Nowa oś`;

  return (
    <div
      role="group"
      aria-label={name}
      className={`${EDIT_ONLY_CLASS_NAME} flex w-full flex-col gap-3 rounded-2xl border border-dashed border-gi-primary/30 bg-white pt-3 pr-3 pb-3.5 pl-3 md:pr-4 md:pb-4`}
    >
      <div className="flex items-center justify-between gap-2">
        <GhostAxisTitle onType={(typed) => onCreate({ name: typed })} />
        <div className="opacity-50 hover:opacity-100 focus-within:opacity-100">
          <AxisTypeSelect value="" onChange={(kind) => onCreate({ kind })} />
        </div>
      </div>
      <AxisTrack
        axis={{ id: OUTLINE_AXIS_ID, kind: "regular", sides: NO_ORIENTATIONS }}
        name={name}
        groups={orientationGroups}
        isPhone={isPhone}
        isOutline
        onSideChange={(side, [orientationId]) => {
          if (orientationId) onCreate({ side, orientationId });
        }}
      />
    </div>
  );
};
