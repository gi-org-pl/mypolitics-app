import { STALE_CHUNK_RELOAD_STORAGE_KEY } from "@/constants/storage";
import type { TextStorage } from "@/types/storage";

// A file of the app that does not load once the page is open is, nearly
// always, a file of an earlier build: every deployment of the site replaces
// the whole of it, so a page whose HTML came before a deployment asks for
// chunks that are no longer there. Reloading takes the HTML of the build that
// is live now, with chunks that exist. The tab reloads at most once per build:
// the build it reloaded from is kept in the tab's storage, so a chunk of the
// same build that fails again - a network that is down, a copy of the old HTML
// still cached - leaves the failure to the page instead of reloading in a
// loop. Without a build to name or a storage that keeps it, nothing reloads.
export const reloadOnStaleChunk = (
  build: string | undefined,
  storage: TextStorage | undefined,
  reload: () => void,
): void => {
  if (!build || !storage) return;
  if (storage.getItem(STALE_CHUNK_RELOAD_STORAGE_KEY) === build) return;

  storage.setItem(STALE_CHUNK_RELOAD_STORAGE_KEY, build);

  // A full or restricted storage drops the write; without the note every load
  // of the page would reload it once more.
  if (storage.getItem(STALE_CHUNK_RELOAD_STORAGE_KEY) !== build) return;

  reload();
};
