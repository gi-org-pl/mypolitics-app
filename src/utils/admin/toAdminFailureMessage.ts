import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { AdminFailure } from "@/types/admin";

// What a dialog of the panel says when its step failed and it stays open.
export const toAdminFailureMessage = (
  failure: AdminFailure,
): MessageDescriptor => {
  switch (failure.kind) {
    case "signed-out":
      return msg`Sesja wygasła. Zaloguj się ponownie.`;
    case "google-required":
      return msg`Zaloguj się przez Google, aby to zrobić.`;
    case "forbidden":
      return msg`Nie masz uprawnień do tego kroku.`;
    case "reviewer-required":
      return msg`Ten krok może zrobić tylko recenzent. Rolę recenzenta daje grupa w Google Workspace.`;
    case "not-found":
      return msg`Tego już nie ma. Odśwież stronę.`;
    case "conflict":
      return msg`Coś zmieniło się w międzyczasie. Odśwież stronę.`;
    case "invalid":
      return msg`Sprawdź pola i spróbuj ponownie.`;
    default:
      return msg`Nie udało się. Spróbuj ponownie.`;
  }
};
