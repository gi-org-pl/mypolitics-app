export interface AxisTitleFieldProps {
  title: string; // "" while the axis has no title yet
  onRename: (title: string) => void;
}
