import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { OrientationFormValues, OrientationUses } from "@/types/editor";
import { readAvatarConfig } from "@/utils/avatar/config/readAvatarConfig";

// The values of a new orientation (the default emblem, its symbol following
// the name), of one being edited (a figure, 01) and of a silhouette (04), as
// the frames draw them.
export const NEW_ORIENTATION_VALUES: OrientationFormValues = {
  name: "",
  kind: "idea",
  color: 22,
  description: "",
  fullDescription: "",
  website: "",
  avatar: readAvatarConfig([], ""),
};

export const EDITED_ORIENTATION_VALUES: OrientationFormValues = {
  name: "Rowerzysta",
  kind: "identity",
  color: 20,
  description: "Jeździ rowerem na co dzień i chce bezpiecznych tras.",
  fullDescription: "",
  website: "",
  avatar: {
    style: "01",
    symbol: "bicycle",
    preset: "m",
    ...AVATAR_PRESETS.m,
  },
};

export const SILHOUETTE_ORIENTATION_VALUES: OrientationFormValues = {
  name: "Europejczyk",
  kind: "identity",
  color: 22,
  description: "Czuje się obywatelem Europy.",
  fullDescription: "",
  website: "",
  avatar: { style: "04", symbol: "eu", preset: "f", ...AVATAR_PRESETS.f },
};

export const ORIENTATION_USES: OrientationUses = {
  questions: 2,
  answers: 4,
  axes: ["Transport"],
  modules: ["Kompas"],
};
