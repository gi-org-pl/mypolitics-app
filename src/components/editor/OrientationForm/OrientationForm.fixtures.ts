import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { OrientationFormValues, OrientationUses } from "@/types/editor";
import { toOrientationFormLook } from "@/utils/quiz-draft/toOrientationFormLook";

// The values of a new orientation (an icon following the name), of one
// being edited (a figure, 01), of a silhouette (04), of an orientation with a
// chosen icon and of one that came with its own image, as the frames draw
// them.
export const NEW_ORIENTATION_VALUES: OrientationFormValues = {
  name: "",
  kind: "idea",
  color: 22,
  description: "",
  fullDescription: "",
  website: "",
  ...toOrientationFormLook([]),
};

export const EDITED_ORIENTATION_VALUES: OrientationFormValues = {
  name: "Rowerzysta",
  kind: "identity",
  color: 20,
  description: "Jeździ rowerem na co dzień i chce bezpiecznych tras.",
  fullDescription: "",
  website: "",
  look: "avatar",
  avatar: {
    style: "01",
    symbol: "bicycle",
    preset: "m",
    ...AVATAR_PRESETS.m,
  },
  icon: "",
  party: "",
};

export const SILHOUETTE_ORIENTATION_VALUES: OrientationFormValues = {
  name: "Europejczyk",
  kind: "identity",
  color: 22,
  description: "Czuje się obywatelem Europy.",
  fullDescription: "",
  website: "",
  look: "avatar",
  avatar: { style: "04", symbol: "eu", preset: "f", ...AVATAR_PRESETS.f },
  icon: "",
  party: "",
};

export const ICON_ORIENTATION_VALUES: OrientationFormValues = {
  name: "Pacyfizm",
  kind: "idea",
  color: 6,
  description: "Spory rozwiązuje się bez przemocy.",
  fullDescription: "",
  website: "",
  ...toOrientationFormLook([{ key: "icon", value: "fa-dove" }]),
};

export const OWN_IMAGE_ORIENTATION_VALUES: OrientationFormValues = {
  name: "Partia Zielonych",
  kind: "organisation",
  color: "#4caf50",
  description: "Partia ekologiczna.",
  fullDescription: "",
  website: "",
  ...toOrientationFormLook([
    {
      key: "image",
      value:
        "https://orlow.fra1.cdn.digitaloceanspaces.com/frontend/public/icons/v2/zieloni.png",
    },
  ]),
};

export const ORIENTATION_USES: OrientationUses = {
  questions: 2,
  answers: 4,
  axes: ["Transport"],
  modules: ["Kompas"],
};
