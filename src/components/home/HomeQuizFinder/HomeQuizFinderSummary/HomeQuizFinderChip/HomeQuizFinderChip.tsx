import { useLingui } from "@lingui/react/macro";

import pencilIcon from "@/assets/icons/pencil.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { HomeQuizFinderChipProps } from "./HomeQuizFinderChip.types";

// One answer of the finder as a white pill on the picture: the short name of
// its question, the answer in bold and a pencil. Pressing it opens its
// question again, with the answer marked.
export const HomeQuizFinderChip = ({
  name,
  answer,
  onEdit,
}: HomeQuizFinderChipProps) => {
  const { t } = useLingui();
  const label = `${name}: ${answer}`;

  return (
    <button
      type="button"
      aria-label={t`Zmień odpowiedź - ${label}`}
      onClick={onEdit}
      className={`flex h-10 items-center gap-2 rounded-full border border-gi-primary/20 bg-white pr-3 pl-4 text-sm leading-5 text-gi-primary transition-colors duration-200 hover:bg-gi-ash ${FOCUS_CLASS_NAME}`}
    >
      <span>
        {name}: <span className="font-bold">{answer}</span>
      </span>
      <span
        aria-hidden="true"
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
        style={getIconMaskStyle(pencilIcon)}
      />
    </button>
  );
};
