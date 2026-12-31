import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

// The exact rules behind the scenes. Every number in them is checked against
// the code in `HowItWorksRules.test.tsx`.
export const RULES: readonly {
  id: string;
  question: MessageDescriptor;
  answer: MessageDescriptor;
}[] = [
  {
    id: "points",
    question: msg`Ile punktów daje odpowiedź?`,
    answer: msg`Na skali „zdecydowanie” domyślnie daje 2 punkty, a „częściowo” 1 punkt. Zgoda liczy się jednej orientacji, a sprzeciw drugiej. Gdy odpowiedzi są do wyboru z listy, punkty ustala autor quizu.`,
  },
  {
    id: "skipped",
    question: msg`Co z pominiętym pytaniem?`,
    answer: msg`Nie daje punktów nikomu, ale dalej liczy się do punktów, które można było zebrać. Im więcej pytań pominiesz, tym niższy otrzymasz wynik procentowy dla każdej orientacji.`,
  },
  {
    id: "topic",
    question: msg`O ile więcej waży ważny temat?`,
    answer: msg`To ustala każdy quiz, a w naszym przykładzie jest to 1,5 raza. Mnożymy i zebrane punkty, i te do zebrania. Dlatego procent może też spaść, jeśli akurat w tym temacie pasujesz słabiej.`,
  },
  {
    id: "axis",
    question: msg`Skąd biorą się liczby na osi?`,
    answer: msg`Dzielimy procent jednej orientacji przez sumę procentów obu orientacji. Jeśli mają 60% i 20%, oś pokaże 75% i 25%.`,
  },
  {
    id: "compass",
    question: msg`Jak trafiasz na swoje miejsce na kompasie?`,
    answer: msg`Na każdej osi odejmujemy procent jednej orientacji od procentu drugiej. Gdy są równe, punkt stoi pośrodku.`,
  },
  {
    id: "match",
    question: msg`Kiedy quiz mówi, że do kogoś pasujesz?`,
    answer: msg`Od 80% to dopasowanie, a od 50% częściowe dopasowanie. Poniżej 26% wynik zwykle nie podaje żadnej nazwy.`,
  },
  {
    id: "vote",
    question: msg`Czy wynik mówi, na kogo głosować?`,
    answer: msg`Nie. Pokazuje, do czego pasują Twoje odpowiedzi w tym jednym quizie. Wybór należy do Ciebie.`,
  },
];
