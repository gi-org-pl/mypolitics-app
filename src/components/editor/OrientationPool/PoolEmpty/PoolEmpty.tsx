import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import plusIcon from "@/assets/icons/plus.svg";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { PoolEmptyProps } from "./PoolEmpty.types";

// The pool of a quiz with no orientation yet: what orientations are, and the
// way to the first one. A quiz that is only read says just that it has none.
export const PoolEmpty = ({ onCreate }: PoolEmptyProps) => {
  const { t } = useLingui();

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-gi-light-gray-dark px-4 py-6 text-center">
      <div className="flex flex-col gap-2">
        <p className="text-base leading-5 font-bold text-gi-primary">{t`Brak orientacji`}</p>
        {onCreate && (
          <p className="text-sm leading-5 text-gi-dark-gray">{t`Orientacje to możliwe wyniki quizu, np. organizacje, idee albo miejsca. Dodaj pierwszą.`}</p>
        )}
      </div>
      {onCreate && (
        <Button type="primary" variant="primary" onClick={onCreate}>
          <span
            aria-hidden
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
            style={getIconMaskStyle(plusIcon)}
          />
          {t`Dodaj orientację`}
        </Button>
      )}
    </div>
  );
};
