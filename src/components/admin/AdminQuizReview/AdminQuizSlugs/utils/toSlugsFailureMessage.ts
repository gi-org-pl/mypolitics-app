import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { PATHS } from "@/constants/paths";
import type { SurveySlugsFailure } from "@/types/admin";

// What the review says when the API refused the slugs: the addresses
// another quiz has, or those that cannot be used, by the API's own list
// (one is the usual case: a save adds one slug at a time); a refusal of
// the format, a quiz that is gone, or any other failure.
export const toSlugsFailureMessage = (
  failure: SurveySlugsFailure,
): MessageDescriptor => {
  const addresses =
    "slugs" in failure
      ? failure.slugs.map((slug) => PATHS.quiz(slug)).join(", ")
      : "";

  switch (failure.kind) {
    case "taken":
      return addresses
        ? msg`Inny quiz ma już ten adres: ${addresses}. Wybierz inny.`
        : msg`Inny quiz ma już ten adres. Wybierz inny.`;
    case "reserved":
      return msg`Tego adresu nie można użyć: ${addresses}. Wybierz inny.`;
    case "invalid":
      return msg`Adres może mieć tylko małe litery bez polskich znaków, cyfry i pojedyncze myślniki.`;
    case "not-found":
      return msg`Tego quizu już nie ma. Odśwież stronę.`;
    default:
      return msg`Nie udało się zapisać adresów. Spróbuj ponownie.`;
  }
};
