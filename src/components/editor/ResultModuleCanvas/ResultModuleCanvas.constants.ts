import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

// What a module that points at nothing yet says it is missing, under its
// head, and shows in its body - by what its type needs.
export const MISSING_TEXTS: Record<
  "orientations" | "axes" | "compass",
  { notice: MessageDescriptor; empty: MessageDescriptor }
> = {
  orientations: {
    notice: msg`Brakuje: wybierz orientacje`,
    empty: msg`Brak orientacji`,
  },
  axes: { notice: msg`Brakuje: wybierz osie`, empty: msg`Brak osi` },
  compass: {
    notice: msg`Brakuje: wybierz oś poziomą i pionową`,
    empty: msg`Brak osi kompasu`,
  },
};
