import type { OrientationIconId } from "./orientationIcons";

// The icons of the set that stand in for the SVG icons the identity quiz
// names in the API: by the object key of each file in the old site's image
// store, the icon drawn in its place - the same Font Awesome icon where the
// file is one, and the app's own drawing of the same motif where it is not.
// The quiz then no longer depends on the files. Once the API sends the ids
// themselves, these entries can go.
export const LEGACY_ORIENTATION_ICONS: Readonly<
  Record<string, OrientationIconId>
> = {
  "frontend/public/icons/v2/antyklimatyzm.svg": "fa-temperature-arrow-up",
  "frontend/public/icons/v2/antyunijnosc.svg": "mp-eu-stars-slash",
  "frontend/public/icons/v2/centralizacja.svg": "fa-arrows-to-circle",
  "frontend/public/icons/v2/decentralizacja.svg": "mp-arrows-to-corners",
  "frontend/public/icons/v2/ekologia-klimatyczna.svg": "mp-earth-thermometer",
  "frontend/public/icons/v2/globalizm.svg": "fa-earth-americas",
  "frontend/public/icons/v2/hierarchia-spoleczna.svg": "fa-sitemap",
  "frontend/public/icons/v2/industrializm.svg": "fa-industry",
  "frontend/public/icons/v2/indywidualizm-ekonomiczny.svg": "fa-person",
  "frontend/public/icons/v2/interwencjonizm.svg": "fa-gear",
  "frontend/public/icons/v2/izolacjonizm.svg": "mp-fence",
  "frontend/public/icons/v2/jednowladztwo.svg": "fa-gavel",
  "frontend/public/icons/v2/kosmopolityzm.svg": "fa-globe",
  "frontend/public/icons/v2/ksenofobia.svg": "fa-people-arrows",
  "frontend/public/icons/v2/militaryzm.svg": "fa-gun",
  "frontend/public/icons/v2/opiekunczosc.svg": "fa-hands-holding-child",
  "frontend/public/icons/v2/pacyfizm.svg": "fa-hand-peace",
  "frontend/public/icons/v2/panstwo-minimum.svg": "fa-arrows-to-dot",
  "frontend/public/icons/v2/panstwo-zaangazowane.svg": "fa-maximize",
  "frontend/public/icons/v2/patriotyzm.svg": "fa-flag",
  "frontend/public/icons/v2/progresywizm.svg": "fa-arrow-trend-up",
  "frontend/public/icons/v2/prounijnosc.svg": "mp-eu-stars",
  "frontend/public/icons/v2/religijnosc.svg": "fa-cross",
  "frontend/public/icons/v2/rownosc.svg": "fa-equals",
  "frontend/public/icons/v2/rownowaga-polityczna.svg": "fa-scale-balanced",
  "frontend/public/icons/v2/sekularyzm.svg": "fa-scissors",
  "frontend/public/icons/v2/solidaryzm-ekonomiczny.svg": "fa-handshake-angle",
  "frontend/public/icons/v2/tolerancja.svg": "fa-rainbow",
  "frontend/public/icons/v2/tradycjonalizm.svg": "fa-hourglass-half",
  "frontend/public/icons/v2/wolnosc-moralna.svg": "fa-dove",
  "frontend/public/icons/v2/wolny-rynek.svg": "fa-money-bill",
  "frontend/public/icons/v2/zielona-gospodarka.svg": "mp-industry-leaf",
};
