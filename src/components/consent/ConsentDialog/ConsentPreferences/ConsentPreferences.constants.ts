import { msg } from "@lingui/core/macro";

import type { ConsentCategoryDefinition } from "./ConsentPreferences.types";

// The categories as the preferences list them, in this order.
export const CONSENT_CATEGORIES: ConsentCategoryDefinition[] = [
  {
    id: "necessary",
    label: msg`Niezbędne`,
    description: msg`Potrzebne, żeby serwis działał: logowanie, niedokończona rejestracja konta i zapamiętanie tego wyboru. Zawsze włączone.`,
  },
  {
    id: "analytics",
    label: msg`Analityczne`,
    description: msg`Pomagają nam zrozumieć, jak korzystasz z myPolitics, na przykład ile osób kończy quiz. Nie przekazują Twoich odpowiedzi ani wyników.`,
  },
];
