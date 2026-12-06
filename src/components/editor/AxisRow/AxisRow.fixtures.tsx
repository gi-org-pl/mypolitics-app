import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";
import type { SlotOrientation } from "@/components/shared/OrientationSlot/OrientationSlot.types";
import type { CategoryOption } from "@/types/editor";
import type { OrientationGroup } from "@/types/orientation";

import { useDragSource } from "@/utils/editor-dnd/useDragSource";

import type { AxisRowAxis } from "./AxisRow.types";

// The axes of the V8 board "Component / AxisRow", in the source language.
const ORIENTATIONS = {
  pedestrians: { id: "pedestrians", name: "Miasto pieszych", color: "#2E9E5B" },
  drivers: { id: "drivers", name: "Miasto kierowców", color: "#5C6BC0" },
  cyclist: { id: "cyclist", name: "Rowerzysta", color: "#2A9D8F" },
  driver: { id: "driver", name: "Kierowca", color: "#5F6368" },
  president: { id: "president", name: "Silny prezydent", color: "#8E44AD" },
  residents: { id: "residents", name: "Głos mieszkańców", color: "#1C8FB0" },
  investments: {
    id: "investments",
    name: "Śmiałe inwestycje",
    color: "#D0732C",
  },
  budget: { id: "budget", name: "Ostrożny budżet", color: "#8A6D3B" },
};

export const AXIS_CATEGORIES: CategoryOption[] = [
  { id: "transport", name: "Transport" },
  { id: "local", name: "Samorząd" },
  { id: "finance", name: "Finanse" },
];

export const AXIS_ORIENTATION_GROUPS: OrientationGroup[] = [
  {
    id: "pole",
    label: "Bieguny",
    orientations: [
      ORIENTATIONS.pedestrians,
      ORIENTATIONS.drivers,
      ORIENTATIONS.investments,
      ORIENTATIONS.budget,
      ORIENTATIONS.president,
      ORIENTATIONS.residents,
    ],
  },
  {
    id: "identity",
    label: "Tożsamości",
    orientations: [ORIENTATIONS.cyclist, ORIENTATIONS.driver],
  },
];

export const COMPASS_Y_AXIS: AxisRowAxis = {
  id: "transport",
  name: "Transport",
  kind: "compass_y",
  category: { categoryId: "transport", groupLead: false },
  sides: {
    start: [ORIENTATIONS.pedestrians, ORIENTATIONS.cyclist],
    end: [ORIENTATIONS.drivers, ORIENTATIONS.driver],
  },
};

export const REGULAR_AXIS: AxisRowAxis = {
  id: "power",
  name: "Kto decyduje?",
  kind: "regular",
  category: { categoryId: "local", groupLead: false },
  sides: { start: [ORIENTATIONS.president], end: [ORIENTATIONS.residents] },
};

export const COMPASS_X_AXIS: AxisRowAxis = {
  id: "budget",
  name: "Budżet",
  kind: "compass_x",
  category: { categoryId: "finance", groupLead: false },
  sides: { start: [ORIENTATIONS.investments], end: [ORIENTATIONS.budget] },
};

export const EMPTY_AXIS: AxisRowAxis = {
  id: "parking",
  name: "Parkowanie",
  kind: "compass_x",
  category: { categoryId: "transport", groupLead: false },
  sides: { start: [], end: [] },
};

export const LONG_NAMES_AXIS: AxisRowAxis = {
  id: "long",
  name: "Czy miasto powinno finansować komunikację publiczną z podatku lokalnego?",
  kind: "regular",
  category: { categoryId: null, groupLead: false },
  sides: {
    start: [
      {
        id: "long-start",
        name: "Komitet Obywatelski na rzecz Zrównoważonego Transportu",
        color: "#2A9D8F",
      },
    ],
    end: [
      {
        id: "long-end",
        name: "Stowarzyszenie Kierowców i Przedsiębiorców Śródmieścia",
        color: "#5C6BC0",
      },
    ],
  },
};

// A pill of the side pool, to drag onto an axis end in the stories.
export const PoolPill = ({ orientation }: { orientation: SlotOrientation }) => {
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
