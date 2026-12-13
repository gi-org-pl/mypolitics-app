import { ORIENTATION_ICON_GROUPS } from "@/constants/orientation-icon/orientationIconGroups";
import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import { ORIENTATION_ICON_TERMS } from "@/constants/orientation-icon/orientationIconTerms";
import type { OrientationIconGroupId } from "@/types/orientation-icon";
import { toSlug } from "@/utils/text/toSlug";

import { getOrientationIconName } from "./getOrientationIconName";

const ICON_IDS = Object.keys(ORIENTATION_ICON_TERMS) as OrientationIconId[];

const isFound = (id: OrientationIconId, wanted: string) =>
  wanted === "" ||
  [...ORIENTATION_ICON_TERMS[id].pl, ...ORIENTATION_ICON_TERMS[id].en].some(
    (term) => toSlug(term).includes(wanted),
  );

// The icons of a group (all of them for none), group by group in the
// picker's order and by name in the reader's language inside a group, whose
// name or search words - in Polish or in English, whichever the reader
// types - contain what is searched for, letter case and diacritics ignored.
export const findOrientationIcons = (
  search: string,
  group: OrientationIconGroupId | undefined,
  lang: string,
): OrientationIconId[] => {
  const wanted = toSlug(search);

  return ORIENTATION_ICON_GROUPS.filter(
    ({ id }) => group === undefined || id === group,
  ).flatMap(({ id: groupId }) =>
    ICON_IDS.filter(
      (id) =>
        ORIENTATION_ICON_TERMS[id].group === groupId && isFound(id, wanted),
    ).sort((first, second) =>
      getOrientationIconName(first, lang).localeCompare(
        getOrientationIconName(second, lang),
        lang,
      ),
    ),
  );
};
