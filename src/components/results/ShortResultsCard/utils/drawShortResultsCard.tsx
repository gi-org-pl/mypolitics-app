import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { createRoot } from "react-dom/client";

import { renderNodeToPng } from "@/utils/node-image/renderNodeToPng";

import { ShortResultsCard } from "../ShortResultsCard";
import type { ShortResultsCardProps } from "../ShortResultsCard.types";
import { loadCardImages, waitForCard } from "./waitForCard";

// The card as a picture where it is not on screen: it stands beside the page
// for the moment it is drawn in, out of sight, of the reading order and of the
// scrolled size, and goes away whatever happens.
export const drawShortResultsCard = async (
  props: Omit<ShortResultsCardProps, "ref">,
): Promise<Blob> => {
  await loadCardImages(props.results);

  const place = document.createElement("div");

  place.setAttribute("inert", "");
  place.setAttribute("aria-hidden", "true");
  place.style.cssText = "position:fixed;top:0;right:100%;pointer-events:none";
  document.body.append(place);

  let fail: (error: unknown) => void = () => undefined;
  const root = createRoot(place, { onUncaughtError: (error) => fail(error) });

  try {
    const card = await new Promise<HTMLElement>((resolve, reject) => {
      fail = reject;
      root.render(
        <I18nProvider i18n={i18n}>
          <ShortResultsCard
            {...props}
            ref={(node) => {
              if (node) resolve(node);
            }}
          />
        </I18nProvider>,
      );
    });

    await waitForCard(card);

    return await renderNodeToPng(card);
  } finally {
    root.unmount();
    place.remove();
  }
};
