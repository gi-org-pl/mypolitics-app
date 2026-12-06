// How a slot lays out its pills: a row that wraps, or - a compass axis end
// under the track - a column that keeps to the edge of its end.
export const getSlotLayoutClassName = (
  isStacked: boolean,
  align: "start" | "end",
) => {
  if (!isStacked) return "flex-wrap items-center";

  return `flex-col ${align === "end" ? "items-end" : "items-start"}`;
};
