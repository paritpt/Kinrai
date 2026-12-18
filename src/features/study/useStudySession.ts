// A React "hook": lets a screen read the current test session and re-draw
// itself whenever the session changes.
//
// Returns:
//   undefined    -> still loading (the page is first drawn on the server,
//                   which cannot see the phone's storage)
//   null         -> no test session in this tab (e.g. the owner demo view)
//   StudySession -> the participant's current session

import { useMemo, useSyncExternalStore } from "react";
import {
  parseStoredSession,
  STUDY_CHANGED_EVENT,
  STUDY_KEY,
  type StudySession,
} from "./storage";

const LOADING = "__loading__";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(STUDY_CHANGED_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(STUDY_CHANGED_EVENT, onChange);
  };
}

export function useStudySession(): StudySession | null | undefined {
  const raw = useSyncExternalStore(
    subscribe,
    () => window.sessionStorage.getItem(STUDY_KEY), // in the browser
    () => LOADING, // on the server
  );
  return useMemo(() => (raw === LOADING ? undefined : parseStoredSession(raw)), [raw]);
}
