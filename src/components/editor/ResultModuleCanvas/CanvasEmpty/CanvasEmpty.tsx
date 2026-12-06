import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import plusIcon from "@/assets/icons/plus.svg";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { CanvasEmptyProps } from "./CanvasEmpty.types";

// A result with no modules under the header, on a dashed card: what is
// missing and an example of what to add. On a phone it also holds "Dodaj
// moduł", since the panel of the modules is not beside the canvas there.
export const CanvasEmpty = ({ hasHeader, onAdd }: CanvasEmptyProps) => (
  <div className="flex w-full flex-col items-center gap-2 rounded-2xl border border-dashed border-gi-light-gray-dark px-4 py-6 text-center">
    <p className="text-base leading-4.75 font-bold text-gi-primary">
      {hasHeader ? (
        <Trans>Strona wyniku ma tylko nagłówek</Trans>
      ) : (
        <Trans>Strona wyniku nie ma jeszcze modułów</Trans>
      )}
    </p>
    <p className="text-sm leading-4.5 text-gi-primary/70">
      <Trans>Dodaj moduły, np. ranking orientacji albo kompas.</Trans>
    </p>
    <Button
      type="primary"
      variant="primary"
      className="mt-2 md:hidden"
      onClick={onAdd}
    >
      <span
        aria-hidden
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
        style={getIconMaskStyle(plusIcon)}
      />
      <Trans>Dodaj moduł</Trans>
    </Button>
  </div>
);
