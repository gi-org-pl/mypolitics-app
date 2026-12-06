export interface AdminAuditActorProps {
  actorAccountId?: string; // none: done automatically
  accountId: string; // the account of the view
  names: Record<string, string>; // account id -> name, of those that could be read
}
