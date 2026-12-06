export interface AxisDrawerProps {
  axisIds: readonly string[]; // the axes of the module, in its order
  onClose: () => void; // the cross, Escape and a press on the dimmed editor
}
