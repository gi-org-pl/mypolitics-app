import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { EditorLandingFaqProps } from "./EditorLandingFaq.types";

// The questions an author asks before starting, each in the outlined box of
// the contact block: the question is the whole row, and a press opens the
// answer under it. The first one is open.
export const EditorLandingFaq = ({ items }: EditorLandingFaqProps) => {
  const { i18n } = useLingui();
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-4 md:gap-6"
    >
      <h2
        id={headingId}
        className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
      >
        <Trans>Pytania i odpowiedzi</Trans>
      </h2>
      <ul className="flex flex-col gap-3">
        {items.map((item, index) => (
          <li key={item.question.id}>
            <details
              open={index === 0}
              className="group rounded-3xl border border-gi-primary/12 text-gi-primary"
            >
              <summary
                className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-4 py-4 hover:bg-gi-ash md:px-8 md:py-5 [&::-webkit-details-marker]:hidden ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
              >
                <span className="font-(family-name:--font-family-poppins) text-lg leading-[25px] font-bold md:text-xl md:leading-7">
                  {i18n._(item.question)}
                </span>
                <span
                  aria-hidden="true"
                  className={`${LINK_ICON_MASK_CLASS_NAME} h-1.75 w-3 shrink-0 mask-contain transition-transform group-open:rotate-180 motion-reduce:transition-none`}
                  style={getIconMaskStyle(chevronDownIcon)}
                />
              </summary>
              <p className="px-4 pb-5 text-base leading-5.5 text-gi-dark-gray md:px-8 md:pb-6 md:text-lg md:leading-6.5">
                {i18n._(item.answer)}
              </p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
};
