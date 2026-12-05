import { SHARE_IMAGE } from "@/constants/document";
import { STRUCTURED_DATA_LANGUAGE } from "@/constants/organization";
import type { JsonLd } from "@/types/structured-data";

import { toOrganizationId } from "./toOrganizationId";

// A quiz, as what its page is about: its name and description, its language,
// the organisation that publishes it and the image of its link preview.
export const toQuizJsonLd = ({
  name,
  description,
  imageUrl = SHARE_IMAGE.url,
}: {
  name: string;
  description: string;
  imageUrl?: string;
}): JsonLd => ({
  "@type": "Quiz",
  name,
  description,
  inLanguage: STRUCTURED_DATA_LANGUAGE,
  publisher: { "@id": toOrganizationId() },
  image: imageUrl,
});
