import { Trans, useLingui } from "@lingui/react/macro";

import closeIcon from "@/assets/icons/close.svg";
import infoIcon from "@/assets/icons/info.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import {
  BUTTON_ICON_MASK_CLASS_NAME,
  ICON_MASK_CLASS_NAME,
} from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { EditorLocalNoticeProps } from "./EditorLocalNotice.types";
import { useLocalNotice } from "./utils/useLocalNotice";

// Until sign-in comes, a draft lives only in this browser: a short notice
// under the header says so and offers the export. Closed, it stays closed for
// the tab's session.
export const EditorLocalNotice = ({ onExport }: EditorLocalNoticeProps) => {
  const { t } = useLingui();
  const [isOpen, close] = useLocalNotice();

  if (!isOpen) return null;

  return (
    <div className="mx-4 mb-3 flex items-center gap-2 rounded-2xl bg-gi-ash py-1 ps-3.5 pe-1 text-sm leading-4.5 text-gi-primary md:mx-6 md:mb-4">
      <span
        aria-hidden
        className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain`}
        style={getIconMaskStyle(infoIcon)}
      />
      <p className="min-w-0 flex-1 py-2">
        <Trans>
          Szkic jest zapisany tylko w tej przeglądarce. Żeby go przenieść albo
          zachować,{" "}
          <button
            type="button"
            onClick={onExport}
            className={`rounded-sm font-bold underline underline-offset-2 ${FOCUS_CLASS_NAME}`}
          >
            wyeksportuj go
          </button>
          .
        </Trans>
      </p>
      <button
        type="button"
        aria-label={t`Zamknij`}
        onClick={close}
        className={`flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gi-dark-ash ${FOCUS_CLASS_NAME}`}
      >
        <span
          aria-hidden
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-6 mask-contain`}
          style={getIconMaskStyle(closeIcon)}
        />
      </button>
    </div>
  );
};
