import { ActionList, Select } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import plusIcon from "@/assets/icons/plus.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { getLanguageName } from "@/utils/language/getLanguageName";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { LanguageFlag } from "../LanguageFlag/LanguageFlag";
import type { LanguageAddProps } from "./LanguageAdd.types";

// The add action: the dashed field under the languages, which opens Athena's
// list of the languages the quiz does not have yet, each with its flag.
export const LanguageAdd = ({ codes, onAdd }: LanguageAddProps) => {
  const { i18n } = useLingui();

  return (
    <div
      className={`${EDIT_ONLY_CLASS_NAME} flex w-full flex-col [&>div]:block [&>div]:w-full`}
    >
      <Select
        trigger={
          <button
            type="button"
            className={`flex h-12 w-full items-center gap-2 rounded-2xl border border-dashed border-gi-light-gray-dark px-4 text-base leading-5 font-bold text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
          >
            <span
              aria-hidden
              className={`${ICON_MASK_CLASS_NAME} size-2.5 mask-contain`}
              style={getIconMaskStyle(plusIcon)}
            />
            <Trans>Dodaj język</Trans>
          </button>
        }
      >
        <ActionList
          className="w-full [&_[role=menuitem]]:text-base"
          items={codes.map((code) => ({
            label: (
              <span className="flex items-center gap-2.5">
                <LanguageFlag code={code} />
                {getLanguageName(code, i18n.locale)}
              </span>
            ),
            onClick: () => onAdd(code),
          }))}
        />
      </Select>
    </div>
  );
};
