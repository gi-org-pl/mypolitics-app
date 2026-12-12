import { useLingui } from "@lingui/react/macro";

import { IconPicker } from "@/components/editor/IconPicker/IconPicker";
import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";

import { AVATAR_HEADING_CLASS_NAME } from "../../OrientationForm.constants";
import { ICON_COUNT } from "../OrientationAvatarSection.constants";
import type { OrientationIconChoiceProps } from "./OrientationIconChoice.types";

// "Ikona" with the number of icons of the set, then the icon picker. An icon
// never chosen is the best match for the name and follows it; choosing one
// keeps it.
export const OrientationIconChoice = ({
  name,
  icon,
  color,
  usedIcons,
  onChange,
}: OrientationIconChoiceProps) => {
  const { t } = useLingui();

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h3 className={AVATAR_HEADING_CLASS_NAME}>{t`Ikona`}</h3>
        <span className="text-sm leading-4.5 text-gi-primary/50">
          {ICON_COUNT}
        </span>
      </div>
      <IconPicker
        name={name}
        color={color}
        value={icon || getNameIcon(name)}
        usedIcons={usedIcons}
        onChange={onChange}
      />
    </>
  );
};
