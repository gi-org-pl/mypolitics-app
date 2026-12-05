import type { MetaDescriptor } from "react-router";

import type { ShareImage } from "@/types/document";

// The head tags of the image of a link preview, for Open Graph and for X.
export const toShareImageMeta = ({
  url,
  type,
  width,
  height,
  alt,
}: ShareImage): MetaDescriptor[] => [
  { property: "og:image", content: url },
  { property: "og:image:type", content: type },
  { property: "og:image:width", content: String(width) },
  { property: "og:image:height", content: String(height) },
  { property: "og:image:alt", content: alt },
  { name: "twitter:image", content: url },
  { name: "twitter:image:alt", content: alt },
];
