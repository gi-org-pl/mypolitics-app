// An address the legacy app made known and the page of this app it now
// leads to. The host is to answer it with a permanent redirect (301) in one
// hop; until it can, the app sends the visitor on itself.
export interface LegacyRedirect {
  from: string;
  to: string;
}
