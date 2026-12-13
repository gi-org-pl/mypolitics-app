import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { OrientationIconGroupId } from "@/types/orientation-icon";

// The groups of the icon picker, in the order its chips list them.
export const ORIENTATION_ICON_GROUPS: readonly {
  id: OrientationIconGroupId;
  label: MessageDescriptor;
}[] = [
  { id: "politics", label: msg`Polityka i państwo` },
  { id: "economy", label: msg`Gospodarka i praca` },
  { id: "society", label: msg`Społeczeństwo i ludzie` },
  { id: "values", label: msg`Wartości i wiara` },
  { id: "nature", label: msg`Natura i klimat` },
  { id: "world", label: msg`Świat i transport` },
  { id: "culture", label: msg`Kultura i czas wolny` },
  { id: "signs", label: msg`Znaki i strzałki` },
];

// How many icons the picker suggests for an orientation's name, at most.
export const ORIENTATION_ICON_SUGGESTIONS = 6;
