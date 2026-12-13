import type { NewVersionResult, VersionTarget } from "@/types/draft-store";

export interface NewVersionDialogProps {
  target: VersionTarget;
  onPublish: (reason: string) => Promise<NewVersionResult>;
  onFailed?: () => void; // a try failed: what it found may have changed
  onClose: () => void; // after a cancel, or once the version is done
}
