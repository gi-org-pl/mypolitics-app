import type { OrientationFormValues, OrientationUses } from "@/types/editor";

export interface OrientationFormProps {
  isOpen: boolean;
  initialValues: OrientationFormValues; // what the fields open with
  isNew?: boolean; // "Nowa orientacja" and "Dodaj orientację"; otherwise "Edytuj orientację" and "Zapisz"
  hasGenderedForms?: boolean; // it has a masculine and a feminine name: a new name replaces both
  takenNames?: readonly string[]; // the names of the quiz's other orientations
  usedSymbols?: readonly string[]; // the avatar symbols of the quiz's other orientations, marked in the symbol picker
  usedIcons?: readonly string[]; // the icons of the quiz's other orientations, marked in the icon picker
  usedParties?: readonly string[]; // the ids of the party logos of the quiz's other orientations, marked in the party picker
  uses?: OrientationUses; // where it is used, for the delete confirmation
  isPhone?: boolean; // one column over the whole screen; the colours in a sheet
  onSubmit: (values: OrientationFormValues) => void;
  onDelete?: () => void; // deletes it, once confirmed; none for a new one
  onClose: () => void;
}
