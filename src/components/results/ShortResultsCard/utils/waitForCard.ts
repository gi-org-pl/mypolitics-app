import { AVATAR_FALLBACK_DISC } from "@/constants/avatar/avatarDrawing";
import type { ShortResults } from "@/types/short-results";
import { loadAvatarDrawing } from "@/utils/avatar/drawing/loadAvatarDrawing";
import { toAvatarRendererProps } from "@/utils/avatar/toAvatarRendererProps";
import { toLongHex } from "@/utils/color/toLongHex";
import { loadImage } from "@/utils/node-image/drawing/loadImage";
import { getShortResultsImages } from "@/utils/short-results/getShortResultsImages";

const CHECK_INTERVAL_MS = 50;
const QUIET_CHECKS = 3; // in a row
const CHECKS_MAX = 100;

const pause = () =>
  new Promise((resolve) => setTimeout(resolve, CHECK_INTERVAL_MS));

// Has the images and the drawn avatars of a card ready before it is on the
// page, so that it is complete almost at once. One that does not load leaves
// its disc, as on screen.
export const loadCardImages = async (results: ShortResults): Promise<void> => {
  await Promise.allSettled(
    getShortResultsImages(results).map(async ({ imageUrl, avatar, color }) => {
      const { config } = avatar ? toAvatarRendererProps(avatar) : {};

      if (config) {
        await loadAvatarDrawing(
          config,
          toLongHex(color) ?? AVATAR_FALLBACK_DISC,
        );
      } else if (!avatar && imageUrl) await loadImage(imageUrl);
    }),
  );
};

// Waits until a card on the page is what it will stay: its fonts are loaded,
// its images too, and nothing in it has changed for a few checks. Timers and
// not animation frames, which stop in a tab that is not in front.
export const waitForCard = async (card: HTMLElement): Promise<void> => {
  let last = "";
  let quiet = 0;

  for (let check = 0; check < CHECKS_MAX && quiet < QUIET_CHECKS; check++) {
    await pause();
    await document.fonts?.ready;

    const isLoaded = [...card.querySelectorAll("img")].every(
      ({ complete }) => complete,
    );
    const current = `${card.offsetHeight} ${card.innerHTML}`;

    quiet = isLoaded && current === last ? quiet + 1 : 0;
    last = current;
  }
};
