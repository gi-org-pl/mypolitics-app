export interface AdminAccountFilterOption<T extends string> {
  value?: T; // undefined: every account
  label: string;
}

export interface AdminAccountFilterSelectProps<T extends string> {
  label: string; // what the filter narrows, e.g. "Status"
  options: AdminAccountFilterOption<T>[];
  value?: T;
  onChange: (value?: T) => void;
}
