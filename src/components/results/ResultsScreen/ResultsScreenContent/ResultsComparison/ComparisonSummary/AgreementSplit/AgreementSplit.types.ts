import type { Agreement } from "@/types/comparison";

export interface AgreementSplitProps {
  agreements: Record<Agreement, number>; // how many questions the two agree on, do not, and cannot compare
}
