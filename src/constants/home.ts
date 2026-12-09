import { msg } from "@lingui/core/macro";

import myPoliticsLogo from "@/assets/icons/mypolitics-primary-colour-on-light.svg";
import eurowyborczyLogo from "@/assets/icons/quiz-logo-eurowyborczy-2024.svg";
import radarLogo from "@/assets/icons/quiz-logo-warszawski-radar-wyborczy.svg";
import wyborczyLogo from "@/assets/icons/quiz-logo-wyborczy-2023.svg";
import pytaniaBackground from "@/assets/images/home/quiz-card-600-pytan.webp";
import filozoficznyBackground from "@/assets/images/home/quiz-card-filozoficzny.webp";
import krajeBackground from "@/assets/images/home/quiz-card-kraje-starozytne.webp";
import lata90Background from "@/assets/images/home/quiz-card-lata-90.webp";
import myPoliticsBackground from "@/assets/images/home/quiz-card-mypolitics.webp";
import orientacjaBackground from "@/assets/images/home/quiz-card-orientacja-seksualna.webp";
import muzykaBackground from "@/assets/images/home/quiz-card-preferencje-muzyczne.webp";
import adPersonamLogo from "@/assets/images/partners/ad-personam.svg?no-inline";
import androidLogo from "@/assets/images/partners/android-com-pl.svg?no-inline";
import antywebLogo from "@/assets/images/partners/antyweb.svg?no-inline";
import cyberDefenceLogo from "@/assets/images/partners/cyberdefence24.svg?no-inline";
import demagogLogo from "@/assets/images/partners/demagog.svg?no-inline";
import doRzeczyLogo from "@/assets/images/partners/do-rzeczy.png?no-inline";
import ibrisLogo from "@/assets/images/partners/ibris.png?no-inline";
import kadeciLogo from "@/assets/images/partners/kadeci-rp.png?no-inline";
import mlodeKresyLogo from "@/assets/images/partners/mlode-kresy.png?no-inline";
import namZalezyLogo from "@/assets/images/partners/nam-zalezy.svg?no-inline";
import nowyLadLogo from "@/assets/images/partners/nowy-lad.svg?no-inline";
import obserwatorLogo from "@/assets/images/partners/obserwator-gospodarczy.png?no-inline";
import onetLogo from "@/assets/images/partners/onet.svg?no-inline";
import orbLogo from "@/assets/images/partners/orb.png?no-inline";
import otwartaKonserwaLogo from "@/assets/images/partners/otwarta-konserwa.png?no-inline";
import ourFutureFoundationLogo from "@/assets/images/partners/our-future-foundation.svg?no-inline";
import politologiaLogo from "@/assets/images/partners/politologia-org.png?no-inline";
import politykaLogo from "@/assets/images/partners/polityka.png?no-inline";
import politykaInsightLogo from "@/assets/images/partners/polityka-insight.svg?no-inline";
import polskieRadioLogo from "@/assets/images/partners/polskie-radio.svg?no-inline";
import pravdaLogo from "@/assets/images/partners/pravda.png?no-inline";
import przekanalLogo from "@/assets/images/partners/przekanal.png?no-inline";
import radioWarszawaLogo from "@/assets/images/partners/radio-warszawa.svg?no-inline";
import radioWnetLogo from "@/assets/images/partners/radio-wnet.png?no-inline";
import szopDemaskujeLogo from "@/assets/images/partners/szop-demaskuje.png?no-inline";
import tvRepublikaLogo from "@/assets/images/partners/tv-republika.svg?no-inline";
import tysolLogo from "@/assets/images/partners/tysol.png?no-inline";
import uwagaNaukowyBelkotLogo from "@/assets/images/partners/uwaga-naukowy-belkot.png?no-inline";
import wojnaIdeiLogo from "@/assets/images/partners/wojna-idei.svg?no-inline";
import wpWiadomosciLogo from "@/assets/images/partners/wp-wiadomosci.svg?no-inline";
import wprostLogo from "@/assets/images/partners/wprost.svg?no-inline";
import youngThinkLogo from "@/assets/images/partners/young-think.png?no-inline";
import zgrzytLogo from "@/assets/images/partners/zgrzyt.png?no-inline";
import type { PartnerSection } from "@/components/home/PartnersList/PartnersList.types";
import type {
  HomeFirstQuestionData,
  HomePressEntry,
  HomeQuiz,
} from "@/types/home";

// The content of the home page is static until the API that serves it exists.

// The wall of partners and media of the home page (the owner's split of
// 2026-12-06, with Ad Personam and Our Future Foundation among the partners
// since 2026-12-09): those who worked with us, then those who wrote or spoke
// about us. The two partners stand among the first ones, where the legacy
// wall had them. The first six partners show, the other five open with the
// wall's show-all button; of the media eighteen show from the tablet up and
// nine on a phone. Names of organisations and media are proper names: they
// are not translated. A link leads to the publication or the joint work where
// one is known. The logos are separate files (`?no-inline`), loaded with the
// wall instead of inside the script; their sources are listed in
// `src/assets/images/partners/README.md`. An organisation without an official
// logo file good enough for the wall has no `logoUrl`: its tile shows the
// name.
export const HOME_PARTNER_SECTIONS: PartnerSection[] = [
  {
    title: msg`Współpracowaliśmy z`,
    visibleCount: { phone: 6, desktop: 6 },
    partners: [
      {
        title: "Stowarzyszenie Demagog",
        logoUrl: demagogLogo,
        www: "https://demagog.org.pl/analizy_i_raporty/kliknij-zanim-zaglosujesz-kampania-wybory-bez-oszustw-i-quiz-mypolitics/",
      },
      {
        title: "Ad Personam",
        logoUrl: adPersonamLogo,
        www: "https://ad.personam.pl/",
      },
      {
        title: "Polityka Insight",
        logoUrl: politykaInsightLogo,
        www: "https://www.politykainsight.pl/nowa",
      },
      {
        title: "Our Future Foundation",
        logoUrl: ourFutureFoundationLogo,
        www: "https://off.org.pl/",
      },
      { title: "IBRiS", logoUrl: ibrisLogo, www: "https://ibris.pl/" },
      {
        title: "Stowarzyszenie Pravda",
        logoUrl: pravdaLogo,
        www: "https://pravda.org.pl/",
      },
      {
        title: "Android.com.pl",
        logoUrl: androidLogo,
        www: "https://android.com.pl/tech/920796-quiz-prezydencki-2025/",
      },
      {
        title: "politologia.org",
        logoUrl: politologiaLogo,
        www: "https://www.politologia.org/2025/05/29/quiz-polityczny-mypolitics-fenomen-kampanii-prezydenckiej-2025",
      },
      { title: "Młode Kresy", logoUrl: mlodeKresyLogo, isSquare: true },
      {
        title: "Związek Kadetów Rzeczypospolitej Polskiej",
        logoUrl: kadeciLogo,
      },
      {
        title: "Young Think",
        logoUrl: youngThinkLogo,
        www: "https://www.youngthink.pl/",
      },
    ],
  },
  {
    title: msg`Pisali i mówili o nas`,
    visibleCount: { phone: 9, desktop: 18 },
    partners: [
      {
        title: "Onet",
        logoUrl: onetLogo,
        www: "https://www.onet.pl/informacje/demagog/kampania-wybory-bez-oszustw-i-quiz-mypolitics-w-sluzbie-faktom/5sgekcm,30bc1058",
      },
      {
        title: "Wprost",
        logoUrl: wprostLogo,
        www: "https://www.wprost.pl/kraj/11998051/nie-wiesz-na-kogo-glosowac-skorzystaj-z-latarnika-wyborczego.html",
      },
      {
        title: "Polityka",
        logoUrl: politykaLogo,
        www: "https://www.polityka.pl/tygodnikpolityka/kraj/2229640,1,wyborcze-quizy-kto-je-robi-ile-sa-warte-ciebie-tez-zdziwil-wynik.read",
      },
      { title: "Polskie Radio", logoUrl: polskieRadioLogo },
      { title: "WP Wiadomości", logoUrl: wpWiadomosciLogo },
      {
        title: "Do Rzeczy",
        logoUrl: doRzeczyLogo,
        www: "https://dorzeczy.pl/kraj/726312/oni-nie-czekaja-mlodzi-stworzyli-najpopularniejsze-narzedzie-wyborcze.html",
      },
      {
        title: "TV Republika",
        logoUrl: tvRepublikaLogo,
        www: "https://tvrepublika.pl/Polska/Test-preferencji-przed-II-tura-Wyborow-Prezydenckich-2025/189507",
        isSquare: true,
      },
      {
        title: "Antyweb",
        logoUrl: antywebLogo,
        www: "https://antyweb.pl/latarnik-wyborczy-2025-juz-dostepny",
      },
      {
        title: "Radio Wnet",
        logoUrl: radioWnetLogo,
        www: "https://wnet.fm/2025/05/09/quiz-prezydencki2025-czym-jest/",
      },
      {
        title: "Radio Warszawa",
        logoUrl: radioWarszawaLogo,
        isSquare: true,
      },
      {
        title: "CyberDefence24",
        logoUrl: cyberDefenceLogo,
        www: "https://cyberdefence24.pl/cyberbezpieczenstwo/problemy-z-quizem-preferencji-wyborczych-mypolitics-wskazuje-przyczyne",
      },
      {
        title: "TySol.pl",
        logoUrl: tysolLogo,
        www: "https://www.tysol.pl/a140872-nasz-patronat-swiadomy-wybor-w-czasach-chaosu-informacyjnego-rozmowa-z-zespolem-mypolitics",
      },
      {
        title: "Nowy Ład",
        logoUrl: nowyLadLogo,
        www: "https://nlad.pl/ponad-300-000-polakow-wzielo-udzial-w-quizie-prezydencki2025-najwiekszym-narzedziu-analitycznym-na-wybory-prezydenckie-2025/",
      },
      {
        title: "Obserwator Gospodarczy",
        logoUrl: obserwatorLogo,
        www: "https://obserwatorgospodarczy.pl/2025/05/31/przyjecie-euro-przez-polske-mlodzi-sa-stanowczo-na-nie/",
      },
      {
        title: "Nam Zależy",
        logoUrl: namZalezyLogo,
        www: "https://namzalezy.pl/",
      },
      {
        title: "Wojna Idei",
        logoUrl: wojnaIdeiLogo,
        www: "https://www.wojnaidei.pl/",
      },
      {
        title: "Zgrzyt",
        logoUrl: zgrzytLogo,
        www: "https://youtu.be/qfGTeHu4uss",
        isSquare: true,
      },
      {
        title: "Szop Demaskuje",
        logoUrl: szopDemaskujeLogo,
        www: "https://youtu.be/CtCKA5PbAVE",
        isSquare: true,
      },
      {
        title: "Uwaga! Naukowy Bełkot",
        logoUrl: uwagaNaukowyBelkotLogo,
        www: "https://www.youtube.com/@naukowy.belkot/videos",
      },
      {
        title: "ORB",
        logoUrl: orbLogo,
        www: "https://www.youtube.com/@ORB_NEWS",
        isSquare: true,
      },
      {
        title: "Przekanał",
        logoUrl: przekanalLogo,
        www: "https://www.youtube.com/@przekanal",
        isSquare: true,
      },
      {
        title: "Otwarta Konserwa",
        logoUrl: otwartaKonserwaLogo,
        www: "https://www.youtube.com/@OtwartaKonserwa",
      },
    ],
  },
];

// The publications about myPolitics, the newest first: the outlet, the
// headline as the outlet published it and the date of the publication, both
// read from the publication itself (2026-12-06). Only those with a date that
// could be checked. The six highlighted are the cards of the home page; the
// others open under "Wszystkie publikacje". The logos are separate files
// (`?no-inline`), loaded with the cards instead of inside the script.
export const HOME_PRESS: readonly HomePressEntry[] = [
  {
    outlet: "Obserwator Gospodarczy",
    logoUrl: obserwatorLogo,
    headline: "Przyjęcie euro przez Polskę? Młodzi są stanowczo na nie!",
    date: "2025-05-31",
    url: "https://obserwatorgospodarczy.pl/2025/05/31/przyjecie-euro-przez-polske-mlodzi-sa-stanowczo-na-nie/",
    kind: "article",
  },
  {
    outlet: "politologia.org",
    logoUrl: politologiaLogo,
    headline:
      "Quiz polityczny myPolitics – fenomen kampanii prezydenckiej 2025",
    date: "2025-05-29",
    url: "https://www.politologia.org/2025/05/29/quiz-polityczny-mypolitics-fenomen-kampanii-prezydenckiej-2025",
    kind: "article",
  },
  {
    outlet: "TV Republika",
    logoUrl: tvRepublikaLogo,
    headline:
      "Latarnik wyborczy myPolitics – internetowy quiz, który pokaże, do którego z kandydatów na Prezydenta RP jest Ci najbliżej",
    date: "2025-05-23",
    url: "https://tvrepublika.pl/Polska/Test-preferencji-przed-II-tura-Wyborow-Prezydenckich-2025/189507",
    kind: "article",
    isHighlighted: true,
  },
  {
    outlet: "Szop Demaskuje",
    logoUrl: szopDemaskujeLogo,
    headline: "Jak boty wspierają kandydata na prezydenta Polski...",
    date: "2025-05-16",
    url: "https://youtu.be/CtCKA5PbAVE",
    kind: "video",
  },
  {
    outlet: "Zgrzyt",
    logoUrl: zgrzytLogo,
    headline: "WIELKI TEST POGLĄDÓW POLITYCZNYCH (WYBORY PREZYDENCKIE 2025)",
    date: "2025-05-15",
    url: "https://youtu.be/qfGTeHu4uss",
    kind: "video",
  },
  {
    outlet: "Do Rzeczy",
    logoUrl: doRzeczyLogo,
    headline:
      "Oni nie czekają. Młodzi stworzyli najpopularniejsze narzędzie wyborcze w Polsce",
    date: "2025-05-13",
    url: "https://dorzeczy.pl/kraj/726312/oni-nie-czekaja-mlodzi-stworzyli-najpopularniejsze-narzedzie-wyborcze.html",
    kind: "article",
    isHighlighted: true,
  },
  {
    outlet: "CyberDefence24",
    logoUrl: cyberDefenceLogo,
    headline:
      "Problemy z quizem preferencji wyborczych. myPolitics wskazuje przyczynę",
    date: "2025-05-12",
    url: "https://cyberdefence24.pl/cyberbezpieczenstwo/problemy-z-quizem-preferencji-wyborczych-mypolitics-wskazuje-przyczyne",
    kind: "article",
  },
  {
    outlet: "Nowy Ład",
    logoUrl: nowyLadLogo,
    headline:
      "Ponad 300 000 Polaków wzięło udział w quizie #Prezydencki2025 – największym narzędziu analitycznym na wybory prezydenckie 2025",
    date: "2025-05-09",
    url: "https://nlad.pl/ponad-300-000-polakow-wzielo-udzial-w-quizie-prezydencki2025-najwiekszym-narzedziu-analitycznym-na-wybory-prezydenckie-2025/",
    kind: "article",
    isHighlighted: true,
  },
  {
    outlet: "Radio Wnet",
    logoUrl: radioWnetLogo,
    headline: "Quiz #Prezydencki2025. Czym jest?",
    date: "2025-05-09",
    url: "https://wnet.fm/2025/05/09/quiz-prezydencki2025-czym-jest/",
    kind: "article",
  },
  {
    outlet: "Onet",
    logoUrl: onetLogo,
    headline:
      "Kampania „Wybory bez oszustw” i quiz myPolitics w służbie faktom",
    date: "2025-04-25",
    url: "https://www.onet.pl/informacje/demagog/kampania-wybory-bez-oszustw-i-quiz-mypolitics-w-sluzbie-faktom/5sgekcm,30bc1058",
    kind: "article",
    isHighlighted: true,
  },
  {
    outlet: "Wprost",
    logoUrl: wprostLogo,
    headline:
      "Latarnik Wyborczy 2025. Te testy pokażą, na kogo powinieneś głosować",
    date: "2025-04-25",
    url: "https://www.wprost.pl/kraj/11998051/nie-wiesz-na-kogo-glosowac-skorzystaj-z-latarnika-wyborczego.html",
    kind: "article",
    isHighlighted: true,
  },
  {
    outlet: "Android.com.pl",
    logoUrl: androidLogo,
    headline:
      "Nie wiesz na kogo zagłosować? Oto nowy quiz wyborczy #Prezydencki2025",
    date: "2025-04-25",
    url: "https://android.com.pl/tech/920796-quiz-prezydencki-2025/",
    kind: "article",
  },
  {
    outlet: "Antyweb",
    logoUrl: antywebLogo,
    headline: "Nie wiesz, na kogo głosować? Ta strona ci pomoże",
    date: "2025-04-24",
    url: "https://antyweb.pl/latarnik-wyborczy-2025-juz-dostepny",
    kind: "article",
  },
  {
    outlet: "Polityka",
    logoUrl: politykaLogo,
    headline:
      "Wyborcze quizy: kto je robi, ile są warte. Ciebie też zdziwił wynik?",
    date: "2023-10-03",
    url: "https://www.polityka.pl/tygodnikpolityka/kraj/2229640,1,wyborcze-quizy-kto-je-robi-ile-sa-warte-ciebie-tez-zdziwil-wynik.read",
    kind: "article",
    isHighlighted: true,
  },
];

// The quiz the home page features above the others, in its hero.
export const HOME_FEATURED_QUIZ_SLUG = "mypolitics";

// The first question of the identity quiz (the hero's quiz), which the home
// page asks without loading the quiz. The identifiers are the quiz's own
// (survey 60beb898-a4e4-4160-88c4-07a9931ab499, the project's latest on
// 2026-12-06), so the answer is saved in the quiz's session and the quiz goes
// on at the second question. A new version of the quiz with other identifiers
// makes the answer one the session ignores, and the quiz then starts at its
// first question as usual.
export const HOME_FIRST_QUESTION: HomeFirstQuestionData = {
  questionId: "30eb37ca-ba31-4fed-9b36-d9915dcb57f1",
  text: msg`Rząd powinien promować postawy patriotyczne wśród obywateli.`,
  answers: [
    {
      id: "c1646132-3eb5-49ac-8b8d-525bc9177baa",
      kind: "strongly-agree",
      text: msg`Zdecydowanie za`,
    },
    {
      id: "7b59c12a-dbc5-434b-aba8-79bea547d193",
      kind: "agree",
      text: msg`Częściowo za`,
    },
    {
      id: "75cf6b16-bfce-4b74-baa4-03ea0f7e9a48",
      kind: "disagree",
      text: msg`Częściowo przeciw`,
    },
    {
      id: "94ce6676-e17d-40ea-9e97-dfdc0b35b8eb",
      kind: "strongly-disagree",
      text: msg`Zdecydowanie przeciw`,
    },
  ],
};

// The quizzes of the "Wyróżnione" section under the hero, in this order: the
// presidential quiz and "Polskie Lata 90." (the design of #618). The list
// below the section leaves them out.
export const HOME_HIGHLIGHTED_QUIZ_SLUGS: readonly string[] = [
  "prezydencki2025",
  "polskie-lata-90",
];

// The hero's picture is the identity quiz's own pattern drawn in the
// myPolitics blues instead of the quiz's colours (the owner's decision,
// #617): `--color-mp-light-blue`, `--color-mp-blue`, `--color-mp-dark-blue`
// and `--color-mp-grey-blue` of `src/index.css`. The generator takes colour
// values, not CSS tokens. Its base comes out about #00596D, under which white
// text has 7.9:1.
export const HOME_HERO_COLORS: readonly string[] = [
  "#00B3DB",
  "#0092B8",
  "#00718F",
  "#4E8EAC",
];

// How long the hero's example result takes to give way to the next one: the
// old example slides out to the left while the new one slides in from the
// right. The hero waits that long before it drops the old one, and the
// example moves for that long.
export const HOME_HERO_SAMPLE_SLIDE_MS = 450;

// The quizzes of the home page before the catalogue (#615): the landing pages
// of the quizzes the catalogue does not hold yet still read them.
export const FEATURED_QUIZ: HomeQuiz = {
  id: "mypolitics",
  name: msg`myPolitics`,
  categories: [],
  logoUrl: myPoliticsLogo,
  backgroundUrl: myPoliticsBackground,
  description: msg`<0>Najbardziej zaawansowany test poglądów politycznych.</0> Poznaj swoją tożsamość, najbliższą ideologię, partię i porównaj ze znajomymi!`,
  tags: [msg`+1.5M osób`, msg`15 min`],
};

export const HOME_QUIZZES: HomeQuiz[] = [
  {
    id: "wyborczy-2023",
    name: msg`Wyborczy 2023`,
    categories: ["electoral"],
    logoUrl: wyborczyLogo,
    description: msg`<0>Poznaj najbliższe sobie komitety wyborcze!</0> Dowiesz się także, który z nich jest Tobie najbliższy w określonych tematach.`,
    tags: [msg`+40K osób`, msg`9 min`],
  },
  {
    id: "eurowyborczy-2024",
    name: msg`Eurowyborczy 2024`,
    categories: ["electoral"],
    logoUrl: eurowyborczyLogo,
    description: msg`<0>Poznaj najbliższe sobie europejskie frakcje!</0> Dowiesz się także, która z nich jest Tobie najbliższa w określonych tematach.`,
    tags: [msg`+40K osób`, msg`9 min`],
  },
  {
    id: "warszawski-radar-wyborczy",
    name: msg`Warszawski Radar Wyborczy`,
    categories: ["electoral"],
    logoUrl: radarLogo,
    description: msg`<0>Poznaj najbliższych sobie warszawskich polityków!</0> Dowiesz się także, który z nich jest Tobie najbliższy w określonych tematach.`,
    tags: [msg`+40K osób`, msg`9 min`],
  },
  {
    id: "polskie-lata-90",
    name: msg`Polskie Lata 90.`,
    categories: ["social"],
    backgroundUrl: lata90Background,
    badge: msg`Kiedyś to było... no właśnie, jak?`,
    description: msg`<0>Wróć do czasów transformacji!</0> Sprawdź, do której partii lat 90. byłoby Ci najbliżej.`,
    tags: [msg`+25K osób`, msg`8 min`],
  },
  {
    id: "600-pytan",
    name: msg`600+ pytań`,
    categories: ["social"],
    backgroundUrl: pytaniaBackground,
    badge: msg`Najdłuższy quiz na myPolitics!`,
    description: msg`<0>Quiz dla wytrwałych.</0> Ponad 600 pytań, które prześwietlą Twoje poglądy w każdym szczególe.`,
    tags: [msg`+10K osób`, msg`90 min`],
  },
  {
    id: "preferencje-muzyczne",
    name: msg`Preferencje muzyczne`,
    categories: ["social"],
    backgroundUrl: muzykaBackground,
    badge: msg`Zamiast o politykę, pokłóćmy się o muzykę!`,
    description: msg`<0>Powiedz, czego słuchasz.</0> Dowiedz się, jakim typem słuchacza jesteś i z kim dzielisz gust.`,
    tags: [msg`+15K osób`, msg`6 min`],
  },
  {
    id: "filozoficzny",
    name: msg`Filozoficzny`,
    categories: ["social"],
    backgroundUrl: filozoficznyBackground,
    badge: msg`Jaka filozofia Cię reprezentuje?`,
    description: msg`<0>Stoik, hedonista czy pragmatyk?</0> Odkryj nurt filozoficzny, który najlepiej opisuje Twoje podejście do życia.`,
    tags: [msg`+30K osób`, msg`10 min`],
  },
  {
    id: "kraje-starozytne",
    name: msg`Kraje starożytne`,
    categories: ["social"],
    backgroundUrl: krajeBackground,
    badge: msg`Jakie miałbyś poglądy tysiące lat temu?`,
    description: msg`<0>Ateny, Sparta czy Kartagina?</0> Zobacz, w którym starożytnym państwie Twoje poglądy miałyby najwięcej zwolenników.`,
    tags: [msg`+20K osób`, msg`7 min`],
  },
  {
    id: "orientacja-seksualna",
    name: msg`Orientacja seksualna`,
    categories: ["social"],
    backgroundUrl: orientacjaBackground,
    badge: msg`Poznaj co wpływa na Twoją orientację`,
    description: msg`<0>Quiz edukacyjny o tożsamości.</0> Poznaj czynniki, które według badań kształtują orientację.`,
    tags: [msg`+12K osób`, msg`5 min`],
  },
];
