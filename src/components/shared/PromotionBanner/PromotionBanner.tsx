import { useState } from "react";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import {
  PROMOTION_DESKTOP_MEDIA,
  PROMOTION_IMAGE_SIZES,
  PROMOTION_TABLET_MEDIA,
} from "./PromotionBanner.constants";

import type { PromotionBannerProps } from "./PromotionBanner.types";
import { getCurrentPromotion } from "./utils/getCurrentPromotion";

export const PromotionBanner = ({
  promotions,
  fallback,
}: PromotionBannerProps) => {
  // Picked once, so the banner does not change while the page is open.
  const [activePromotion] = useState(() => getCurrentPromotion(promotions));

  if (activePromotion === null) {
    return fallback ?? null;
  }

  // One picture, in the file that fits the width of the screen: the browser
  // downloads only that one. It is the first thing of the page, and so the
  // largest one on its first screen: it is loaded at once and before the
  // rest, and its size is known up front so nothing moves when it arrives.
  return (
    <a
      aria-label={activePromotion.name}
      href={activePromotion.url}
      rel="noopener noreferrer"
      target="_blank"
      className={`block w-full overflow-hidden rounded-2xl ${FOCUS_CLASS_NAME}`}
    >
      <picture>
        <source
          media={PROMOTION_DESKTOP_MEDIA}
          srcSet={activePromotion.imageUrl.desktop}
          {...PROMOTION_IMAGE_SIZES.desktop}
        />
        <source
          media={PROMOTION_TABLET_MEDIA}
          srcSet={activePromotion.imageUrl.tablet}
          {...PROMOTION_IMAGE_SIZES.tablet}
        />
        <img
          src={activePromotion.imageUrl.mobile}
          alt={activePromotion.name}
          title={activePromotion.name}
          fetchPriority="high"
          {...PROMOTION_IMAGE_SIZES.mobile}
          className="block h-auto w-full object-cover"
        />
      </picture>
    </a>
  );
};
