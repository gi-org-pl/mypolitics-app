import type { ResultModule } from "@/types/results";

const getRank = ({
  type,
  axisIds,
}: Pick<ResultModule, "type" | "axisIds">): number => {
  if (type === "header") return 0;

  return axisIds.length === 0 ? 1 : 2;
};

// The result modules by how much they say about what a quiz gives: the header,
// which names the result; then the ones that list orientations; then the axes,
// whose sides only build the result up. Modules of one rank keep the author's
// order.
export const sortModulesByRelevance = <
  Module extends Pick<ResultModule, "type" | "axisIds">,
>(
  modules: readonly Module[],
): Module[] => [...modules].sort((a, b) => getRank(a) - getRank(b));
