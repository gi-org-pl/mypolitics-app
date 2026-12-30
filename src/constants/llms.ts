import { msg } from "@lingui/core/macro";

// The texts of `/llms.txt` (#411) that are not taken from the pages: the
// summary of the site and the lines of the sections. Polish only until the
// languages of the site are decided (#294).

export const LLMS_SUMMARY = msg`myPolitics to bezpłatne quizy polityczne Fundacji Generacja Innowacja. Pokazują, jakie masz poglądy: najbliższe ideologie i partie oraz miejsce na osiach i kompasie politycznym, i pozwalają porównać wynik ze znajomymi. Quiz rozwiązuje się bez zakładania konta.`;

export const LLMS_SECTION_TITLES = {
  quizzes: msg`Quizy`,
  method: msg`Jak liczymy wyniki`,
  documents: msg`Dokumenty`,
};

export const LLMS_METHOD_LINK = {
  name: msg`Jak działa algorytm myPolitics`,
  description: msg`Krok po kroku, na przykładowym quizie: jak z odpowiedzi powstaje wynik.`,
};

export const LLMS_ORGANIZATION_DESCRIPTION = msg`Fundacja, która prowadzi myPolitics.`;

export const LLMS_CONTACT = {
  name: msg`Kontakt`,
  description: msg`Adres e-mail w sprawach serwisu i danych osobowych.`,
};
