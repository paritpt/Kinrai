"use client";

// Owner page box: how many events are recorded on THIS device, a button to
// download them as a JSON file, and a button to clear them (after confirming).

import { useMemo, useSyncExternalStore } from "react";
import {
  clearTrackedEvents,
  countUnsentEvents,
  EVENTS_CHANGED_EVENT,
  getTrackedEvents,
  getTrackedEventsRaw,
} from "@/tracking/events";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENTS_CHANGED_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENTS_CHANGED_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export default function EventsExport() {
  // Read the saved events text; on the server there is nothing to read.
  const raw = useSyncExternalStore(subscribe, getTrackedEventsRaw, () => null);
  // Test events not yet confirmed by the server (normally 0).
  const unsent = useSyncExternalStore(subscribe, countUnsentEvents, () => 0);
  const count = useMemo(() => {
    try {
      return raw ? (JSON.parse(raw) as unknown[]).length : 0;
    } catch {
      return 0;
    }
  }, [raw]);

  function download() {
    const json = JSON.stringify(getTrackedEvents(), null, 2);
    const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `kinrai-events-${new Date().toISOString().slice(0, 19).replace(/:/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function clear() {
    if (window.confirm(`Delete all ${count} recorded events on this device? This can't be undone.`)) {
      clearTrackedEvents();
    }
  }

  return (
    <section className="rounded-2xl bg-white p-4 text-sm">
      <h2 className="font-semibold">Recorded events (this device)</h2>
      <p className="mt-1 text-stone-600">
        {count} {count === 1 ? "event" : "events"} saved in this browser. Test events (from
        a participant link) are also sent to the online event store; demo clicks are not.
      </p>
      <p className="mt-1 text-stone-600">
        Waiting to send: <span className="font-semibold">{unsent}</span>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={download}
          disabled={count === 0}
          className="h-10 flex-1 rounded-full bg-accent font-semibold text-white disabled:opacity-40"
        >
          Download JSON
        </button>
        <button
          type="button"
          onClick={clear}
          disabled={count === 0}
          className="h-10 flex-1 rounded-full border border-stone-300 bg-white font-semibold disabled:opacity-40"
        >
          Clear
        </button>
      </div>
    </section>
  );
}
