// One choice of the chips: what it narrows to, its name, and its icon where
// the list shows one.
export interface FilterChip {
  id: string;
  label: string;
  iconUrl?: string;
}

export interface FilterChipsProps {
  label: string; // what the chips narrow by: the name of the group of chips
  chips: readonly FilterChip[];
  value?: string; // the pressed chip. None: "Wszystkie"
  onChange: (id: string | undefined) => void;
}
