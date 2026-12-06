import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import flagGb from "@/assets/icons/flag-gb.svg";
import flagPl from "@/assets/icons/flag-pl.svg";
import type { AccountLanguage } from "@/types/auth";

// The languages of the e-mails, in the order of the choice: the code each
// segment shows, the name a screen reader says instead, and the flag of the
// row while it is chosen. A new language is one entry here and in
// AccountLanguage.
export const ACCOUNT_LANGUAGE_OPTIONS: readonly {
  id: AccountLanguage;
  code: string; // never translated
  name: MessageDescriptor;
  flag: string;
}[] = [
  { id: "pl", code: "PL", name: msg`polski`, flag: flagPl },
  { id: "en", code: "EN", name: msg`angielski`, flag: flagGb },
];
