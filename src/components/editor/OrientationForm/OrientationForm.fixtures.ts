import type { OrientationFormValues, OrientationUses } from "@/types/editor";

// The values of a new orientation, and of one being edited, as the frames
// draw them.
export const NEW_ORIENTATION_VALUES: OrientationFormValues = {
  name: "",
  kind: "idea",
  color: 22,
  description: "",
  fullDescription: "",
  website: "",
};

export const EDITED_ORIENTATION_VALUES: OrientationFormValues = {
  name: "Rowerzysta",
  kind: "identity",
  color: 20,
  description: "Jeździ rowerem na co dzień i chce bezpiecznych tras.",
  fullDescription: "",
  website: "",
};

export const ORIENTATION_USES: OrientationUses = {
  questions: 2,
  answers: 4,
  axes: ["Transport"],
  modules: ["Kompas"],
};
