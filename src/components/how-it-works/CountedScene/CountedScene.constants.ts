import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

// All a result is calculated from.
export const COUNTED: readonly MessageDescriptor[] = [
  msg`Odpowiedzi`,
  msg`Ważne tematy`,
];

// What the service may know, or be told in the questions about the taker,
// and never gives to the calculation.
export const NOT_COUNTED: readonly MessageDescriptor[] = [
  msg`Wiek`,
  msg`Wykształcenie`,
  msg`Płeć`,
  msg`Miejscowość`,
  msg`Konto`,
  msg`Cudze wyniki`,
];
