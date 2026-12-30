export interface AdminPill<Value extends string = string> {
  value: Value;
  label: string; // passed translated
  count?: number; // how many things it holds, when that is known
}

export interface AdminPillsProps<Value extends string = string> {
  label: string; // the name of the group, passed translated
  pills: readonly AdminPill<Value>[];
  value: Value; // the chosen one
  onChange: (value: Value) => void;
  className?: string;
}
