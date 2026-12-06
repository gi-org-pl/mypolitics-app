import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";
import type { SlotOrientation } from "@/components/shared/OrientationSlot/OrientationSlot.types";
import type { OrientationGroup } from "@/types/orientation";
import { useDragSource } from "@/utils/editor-dnd/useDragSource";

import type { MatchingAnswer } from "./AnswerMatching.types";

// The orientations of the V8 frame "Desktop / Pytania", in the source
// language.
export const MATCHING_ORIENTATIONS: SlotOrientation[] = [
  { id: "green", name: "Komitet Zielone Miasto", color: "#58A55C" },
  { id: "budget-committee", name: "Komitet Rozsądny Budżet", color: "#B4553A" },
  { id: "investments", name: "Śmiałe inwestycje", color: "#D0732C" },
  { id: "budget", name: "Ostrożny budżet", color: "#8A6D3B" },
  { id: "cyclist", name: "Rowerzysta", color: "#2A9D8F" },
  { id: "driver", name: "Kierowca", color: "#5F6368" },
];

const byId = (id: string) =>
  MATCHING_ORIENTATIONS.find((orientation) => orientation.id === id) ?? {
    id,
    name: id,
  };

export const MATCHING_GROUPS: OrientationGroup[] = [
  {
    id: "organisation",
    label: "Organizacje",
    orientations: [byId("green"), byId("budget-committee")],
  },
  {
    id: "pole",
    label: "Bieguny",
    orientations: [byId("investments"), byId("budget")],
  },
  {
    id: "identity",
    label: "Tożsamości",
    orientations: [byId("cyclist"), byId("driver")],
  },
];

// "Miasto może zaciągnąć kredyt na budowę nowej linii tramwajowej." of the
// V8 frame: three answers matched, one not.
export const MATCHED_ANSWERS: MatchingAnswer[] = [
  {
    id: "a1",
    text: "Zdecydowanie się zgadzam",
    step: "agree_strongly",
    weight: 2,
    orientations: [byId("investments"), byId("green")],
  },
  {
    id: "a2",
    text: "Zgadzam się",
    step: "agree",
    weight: 1,
    orientations: [byId("investments")],
  },
  {
    id: "a3",
    text: "Nie zgadzam się",
    step: "disagree",
    weight: 1,
    orientations: [],
  },
  {
    id: "a4",
    text: "Zdecydowanie się nie zgadzam",
    step: "disagree_strongly",
    weight: 2,
    orientations: [byId("budget")],
  },
];

// The same answers before any orientation is matched: the question does not
// count yet.
export const UNMATCHED_ANSWERS: MatchingAnswer[] = MATCHED_ANSWERS.map(
  (answer) => ({ ...answer, orientations: [] }),
);

// Custom answers, one without text and one with an imported weight.
export const CUSTOM_MATCHING_ANSWERS: MatchingAnswer[] = [
  {
    id: "c1",
    text: "Rowerem",
    step: null,
    weight: 1,
    orientations: [byId("cyclist")],
  },
  {
    id: "c2",
    text: "Komunikacją miejską, nawet jeśli jedzie się dłużej niż samochodem",
    step: null,
    weight: 6,
    orientations: [byId("green"), byId("budget-committee"), byId("cyclist")],
  },
  { id: "c3", text: "", step: null, weight: 1, orientations: [] },
];

export const toMatchingOrientations = (ids: readonly string[]) => ids.map(byId);

// A pill of the side pool, to drag onto an answer in the stories.
export const MatchingPoolPill = ({
  orientation,
}: {
  orientation: SlotOrientation;
}) => {
  const source = useDragSource(orientation.id, orientation.name ?? "");

  return (
    <span ref={source.setNodeRef} className="inline-flex">
      <OrientationPill
        orientation={orientation}
        variant={source.isDragging ? "trace" : "pool"}
        handleProps={source.handleProps}
      />
    </span>
  );
};
