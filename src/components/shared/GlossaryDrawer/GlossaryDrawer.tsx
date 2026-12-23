import { useLingui } from "@lingui/react/macro";
import { createPortal } from "react-dom";
import { Link } from "react-router";

import closeIcon from "@/assets/icons/close.svg";
import playIcon from "@/assets/icons/play.svg";
import { SearchField } from "@/components/shared/SearchField/SearchField";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import {
  BUTTON_ICON_MASK_CLASS_NAME,
  ICON_MASK_CLASS_NAME,
} from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { GlossaryDrawerProps } from "./GlossaryDrawer.types";
import { GlossaryEntry } from "./GlossaryEntry/GlossaryEntry";
import { useGlossaryDrawer } from "./utils/useGlossaryDrawer";

// The words of the editor and what they mean: a drawer at the right edge on
// a computer, over the dimmed editor; the full page on a phone. Opened from
// a term it starts on that entry, which also describes the dialog, so a
// screen reader reads it at once; from "Słowniczek" on the full list. The
// search narrows the list by the words and by what they mean.
//
// It is not Athena's Modal, which cannot sit at the edge or fill a phone;
// the focus works as in the auth dialog. Closing - the cross, Escape, a press
// on the dimmed editor - gives the focus back to what opened it.
export const GlossaryDrawer = ({
  entryId,
  sampleQuizHref,
  onClose,
}: GlossaryDrawerProps) => {
  const { t, i18n } = useLingui();
  const drawer = useGlossaryDrawer(onClose);

  // It only ever opens on a press in the browser, so the body is there.
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex justify-end md:bg-gi-dark-primary/40"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={drawer.dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={drawer.headingId}
        aria-describedby={entryId && drawer.openedId}
        tabIndex={-1}
        onKeyDown={drawer.onKeyDown}
        className="flex h-dvh w-full flex-col gap-4 overflow-y-auto bg-white p-4 outline-none md:w-110 md:border-l md:border-gi-light-gray-dark md:p-6"
      >
        <header className="flex items-center gap-2">
          <h2
            id={drawer.headingId}
            className="flex-1 text-xl leading-6.5 font-bold text-gi-primary"
          >
            {t`Słowniczek`}
          </h2>
          <button
            type="button"
            aria-label={t`Zamknij`}
            onClick={onClose}
            className={`flex size-10 shrink-0 items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash ${FOCUS_CLASS_NAME}`}
          >
            <span
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-6 mask-contain`}
              style={getIconMaskStyle(closeIcon)}
            />
          </button>
        </header>
        <SearchField
          label={t`Szukaj pojęcia`}
          value={drawer.search}
          onChange={drawer.setSearch}
        />
        {drawer.entries.length > 0 ? (
          <dl className="flex flex-col gap-1">
            {drawer.entries.map((entry) => (
              <GlossaryEntry
                key={entry.id}
                id={entry.id === entryId ? drawer.openedId : undefined}
                term={i18n._(entry.term)}
                text={i18n._(entry.text)}
                isOpened={entry.id === entryId}
              />
            ))}
          </dl>
        ) : (
          <p className="px-4 py-3 text-sm leading-5 text-gi-dark-gray">{t`Nic nie pasuje do wyszukiwania.`}</p>
        )}
        {sampleQuizHref && (
          <Link
            to={sampleQuizHref}
            // The drawer lives in the root, above the pages: it closes as
            // the link leads away, or the next page opens under it.
            onClick={onClose}
            className={`flex items-center gap-2 self-start px-4 py-2 text-base leading-5 font-bold text-gi-primary underline ${FOCUS_CLASS_NAME}`}
          >
            <span
              className={`${ICON_MASK_CLASS_NAME} size-3 mask-contain`}
              style={getIconMaskStyle(playIcon)}
            />
            {t`Zobacz przykładowy quiz`}
          </Link>
        )}
      </section>
    </div>,
    document.body,
  );
};
