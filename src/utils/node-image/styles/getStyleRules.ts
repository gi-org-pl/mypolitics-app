interface StyleRule {
  rule: CSSRule;
  baseUrl: string; // what the addresses in the rule are relative to
}

const getSheetRules = (sheet: CSSStyleSheet): StyleRule[] => {
  try {
    return [...sheet.cssRules].map((rule) => ({
      rule,
      baseUrl: sheet.href ?? document.baseURI,
    }));
  } catch {
    // A stylesheet of another origin does not show its rules.
    return [];
  }
};

// The top rules of every stylesheet of the page that can be read, in the
// order they apply.
export const getStyleRules = (): StyleRule[] =>
  [...document.styleSheets].flatMap(getSheetRules);
