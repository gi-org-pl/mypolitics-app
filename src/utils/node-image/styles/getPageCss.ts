import { getStyleRules } from "./getStyleRules";

// The picture shows an element at rest, so nothing in it moves.
const AT_REST_CSS =
  "*,*::before,*::after{animation:none!important;transition:none!important}";

// The rules of the page's stylesheets as one text, without its fonts, which
// are asked for apart: they are files, and most of them are not needed.
export const getPageCss = (): string =>
  [
    ...getStyleRules()
      .filter(({ rule }) => !(rule instanceof CSSFontFaceRule))
      .map(({ rule }) => rule.cssText),
    AT_REST_CSS,
  ].join("\n");
