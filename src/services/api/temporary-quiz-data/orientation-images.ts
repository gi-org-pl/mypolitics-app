import type { QuizBundleImages } from "@/types/quiz-mock";

// TEMPORARY: the party logos of the quizzes from the asset library
// (gi-org-pl/mypolitics-asset-library), by quiz slug, then by orientation type
// and Polish name: the full address of the party's tile, which never changes
// (#884). The bundle generators (`toQuizBundle`, `toApiQuizBundle`) write
// each as the orientation's image in place of the picture it had. Only
// parties are named: the people, the ideologies and the parties the library
// has no logo of, or none that is certainly theirs, keep their images. Read
// only by the generators' tests.

export const TEMPORARY_ORIENTATION_IMAGES: Record<string, QuizBundleImages> = {
  "600-pytan": {
    PARTY: {
      "Nowa Nadzieja":
        "https://assets.mypolitics.pl/assets/library/party-nowa-nadzieja.cd038a2e.svg",
      "Konfederacja Korony Polskiej":
        "https://assets.mypolitics.pl/assets/library/party-kkp.38a15e8e.webp",
      "Kukiz'15":
        "https://assets.mypolitics.pl/assets/library/party-kukiz15.2d197524.svg",
      Libertarianie:
        "https://assets.mypolitics.pl/assets/library/party-libertarianie.405a3068.webp",
      "Możemy!":
        "https://assets.mypolitics.pl/assets/library/party-mozemy.138a1830.webp",
      ".Nowoczesna":
        "https://assets.mypolitics.pl/assets/library/party-nowoczesna.5f1f29a7.svg",
      Odpowiedzialność:
        "https://assets.mypolitics.pl/assets/library/party-odpowiedzialnosc.33a4fd01.svg",
      "Polska Partia Socjalistyczna":
        "https://assets.mypolitics.pl/assets/library/party-pps.8356f27e.svg",
      "Polskie Stronnictwo Ludowe":
        "https://assets.mypolitics.pl/assets/library/party-psl.6d8fcad3.svg",
      "Ruch Narodowy":
        "https://assets.mypolitics.pl/assets/library/party-ruch-narodowy.7c7e9ab2.svg",
      "Unia Europejskich Demokratów":
        "https://assets.mypolitics.pl/assets/library/party-ued.ef1b6154.webp",
      Wiosna:
        "https://assets.mypolitics.pl/assets/library/party-wiosna.928d70b7.svg",
      "Partia Zieloni":
        "https://assets.mypolitics.pl/assets/library/party-zieloni.357835e2.svg",
      "Platforma Obywatelska":
        "https://assets.mypolitics.pl/assets/library/party-po.2e91a901.svg",
      Razem:
        "https://assets.mypolitics.pl/assets/library/party-razem.7c45234e.webp",
      "Unia Pracy":
        "https://assets.mypolitics.pl/assets/library/party-unia-pracy.8eba1474.svg",
      "Porozumienie Jarosława Gowina":
        "https://assets.mypolitics.pl/assets/library/party-porozumienie.2bfe9c01.webp",
      "Narodowe Odrodzenie Polski":
        "https://assets.mypolitics.pl/assets/library/party-nop.79e307d5.svg",
      "Prawo i Sprawiedliwość":
        "https://assets.mypolitics.pl/assets/library/party-pis.40dc337e.svg",
      "Komunistyczna Partia Polski":
        "https://assets.mypolitics.pl/assets/library/party-kpp.fdb4ac75.webp",
      PolExit:
        "https://assets.mypolitics.pl/assets/library/party-polexit.cb370f2d.webp",
      "Polska 2050 Szymona Hołowni":
        "https://assets.mypolitics.pl/assets/library/party-polska-2050.d0ac24dc.svg",
      "Federacja dla Rzeczypospolitej":
        "https://assets.mypolitics.pl/assets/library/party-federacja-dla-rzeczypospolitej.b13f875c.webp",
      "Polska Partia Robotnicza":
        "https://assets.mypolitics.pl/assets/library/party-ppr.a0e6ad8f.svg",
      AgroUnia:
        "https://assets.mypolitics.pl/assets/library/party-agrounia.3a80a9b8.svg",
      Wolnościowcy:
        "https://assets.mypolitics.pl/assets/library/party-wolnosciowcy.3bb44ccf.svg",
    },
  },
  "eurowyborczy-2024": {
    PARTY: {
      "Prawo i Sprawiedliwość":
        "https://assets.mypolitics.pl/assets/library/party-pis.40dc337e.svg",
      "Koalicja Obywatelska":
        "https://assets.mypolitics.pl/assets/library/party-ko.1083124a.svg",
      Konfederacja:
        "https://assets.mypolitics.pl/assets/library/party-konfederacja.908ef936.webp",
      Lewica:
        "https://assets.mypolitics.pl/assets/library/party-nowa-lewica.dfad743f.webp",
      "Trzecia Droga":
        "https://assets.mypolitics.pl/assets/library/party-trzecia-droga.4438fe23.svg",
      PolExit:
        "https://assets.mypolitics.pl/assets/library/party-polexit.cb370f2d.webp",
      "Bezpartyjni Samorządowcy":
        "https://assets.mypolitics.pl/assets/library/party-bezpartyjni-samorzadowcy.d515a2a1.webp",
    },
  },
  "polityka-usa": {
    PARTY: {
      "Partia Demokratyczna":
        "https://assets.mypolitics.pl/assets/library/party-us-democratic.da1342ae.svg",
      "Partia Republikańska":
        "https://assets.mypolitics.pl/assets/library/party-us-republican.9deddcd4.svg",
    },
  },
  "polskie-lata-90": {
    PARTY: {
      "Unia Pracy":
        "https://assets.mypolitics.pl/assets/library/party-unia-pracy.8eba1474.svg",
      "Unia Polityki Realnej":
        "https://assets.mypolitics.pl/assets/library/party-upr.d19c88f9.svg",
      "Unia Demokratyczna":
        "https://assets.mypolitics.pl/assets/library/party-ud.4f6755e6.webp",
      "Polskie Stronnictwo Ludowe":
        "https://assets.mypolitics.pl/assets/library/party-psl.6d8fcad3.svg",
      "Sojusz Lewicy Demokratycznej":
        "https://assets.mypolitics.pl/assets/library/party-sld.f63c37e1.webp",
      "Konfederacja Polski Niepodległej":
        "https://assets.mypolitics.pl/assets/library/party-kpn.613eaaa8.svg",
      "Samoobrona Rzeczypospolitej Polskiej":
        "https://assets.mypolitics.pl/assets/library/party-samoobrona.81ed1a08.svg",
      'Partia "X" Stana Tymińskiego':
        "https://assets.mypolitics.pl/assets/library/party-partia-x.a53d28ca.webp",
      "Polska Zjednoczona Partia Robotnicza":
        "https://assets.mypolitics.pl/assets/library/party-pzpr.3a080720.svg",
      'Akcja Wyborcza "Solidarność"':
        "https://assets.mypolitics.pl/assets/library/party-aws.7967c240.webp",
      "Porozumienie Centrum":
        "https://assets.mypolitics.pl/assets/library/party-pc.5b3229db.svg",
      "Kongres Liberalno-Demokratyczny":
        "https://assets.mypolitics.pl/assets/library/party-kld.a3098671.webp",
    },
  },
  "warszawski-radar-wyborczy": {
    PARTY: {
      Lewica:
        "https://assets.mypolitics.pl/assets/library/party-nowa-lewica.dfad743f.webp",
      "Prawo i Sprawiedliwość":
        "https://assets.mypolitics.pl/assets/library/party-pis.40dc337e.svg",
      "Koalicja Obywatelska":
        "https://assets.mypolitics.pl/assets/library/party-ko.1083124a.svg",
      "Konfederacja i Bezpartyjni":
        "https://assets.mypolitics.pl/assets/library/party-konfederacja-i-bezpartyjni.2c9e1a4f.webp",
      "Ruch Naprawy Polski":
        "https://assets.mypolitics.pl/assets/library/party-rnp.7622ba51.webp",
    },
  },
  "wyborczy-2023": {
    PARTY: {
      Konfederacja:
        "https://assets.mypolitics.pl/assets/library/party-konfederacja.908ef936.webp",
      "Prawo i Sprawiedliwość":
        "https://assets.mypolitics.pl/assets/library/party-pis.40dc337e.svg",
      "Trzecia Droga":
        "https://assets.mypolitics.pl/assets/library/party-trzecia-droga.4438fe23.svg",
      Lewica:
        "https://assets.mypolitics.pl/assets/library/party-nowa-lewica.dfad743f.webp",
      "Koalicja Obywatelska":
        "https://assets.mypolitics.pl/assets/library/party-ko.1083124a.svg",
      "Bezpartyjni Samorządowcy":
        "https://assets.mypolitics.pl/assets/library/party-bezpartyjni-samorzadowcy.d515a2a1.webp",
    },
  },
  mypolitics: {
    PARTY: {
      ".Nowoczesna":
        "https://assets.mypolitics.pl/assets/library/party-nowoczesna.5f1f29a7.svg",
      "Nowa Lewica":
        "https://assets.mypolitics.pl/assets/library/party-nowa-lewica.dfad743f.webp",
      Razem:
        "https://assets.mypolitics.pl/assets/library/party-razem.7c45234e.webp",
      Zieloni:
        "https://assets.mypolitics.pl/assets/library/party-zieloni.357835e2.svg",
      "Platforma Obywatelska":
        "https://assets.mypolitics.pl/assets/library/party-po.2e91a901.svg",
      "Polska 2050":
        "https://assets.mypolitics.pl/assets/library/party-polska-2050.d0ac24dc.svg",
      "Prawo i Sprawiedliwość":
        "https://assets.mypolitics.pl/assets/library/party-pis.40dc337e.svg",
      "Ruch Narodowy":
        "https://assets.mypolitics.pl/assets/library/party-ruch-narodowy.7c7e9ab2.svg",
      "Nowa Nadzieja":
        "https://assets.mypolitics.pl/assets/library/party-nowa-nadzieja.cd038a2e.svg",
      "Polskie Stronnictwo Ludowe":
        "https://assets.mypolitics.pl/assets/library/party-psl.6d8fcad3.svg",
      "Konfederacja Korony Polskiej":
        "https://assets.mypolitics.pl/assets/library/party-kkp.38a15e8e.webp",
    },
  },
};
