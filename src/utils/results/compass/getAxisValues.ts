import type { NolanAxis } from "@/components/results/NolanChart/NolanChart.types";
import type { NolanAxisValues } from "@/types/results";

export const getAxisValues = (axis?: NolanAxis): NolanAxisValues => ({
  start: axis?.start?.entry?.value,
  end: axis?.end?.entry?.value,
});
