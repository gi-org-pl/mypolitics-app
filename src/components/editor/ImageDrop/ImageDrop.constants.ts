import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { ImageDropError } from "./ImageDrop.types";

// What the field says when a file breaks a rule; the requirements stay
// written under it.
export const IMAGE_DROP_ERRORS: Record<ImageDropError, MessageDescriptor> = {
  type: msg`Ten format pliku nie pasuje.`,
  size: msg`Plik jest za duży.`,
  dimensions: msg`Obraz ma inny rozmiar niż wymagany.`,
  unreadable: msg`Nie udało się odczytać obrazu.`,
};
