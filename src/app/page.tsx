// Owner / demo home page ("/").
// Participants don't come here: they get a /study link instead.

import Link from "next/link";
import EventsExport from "@/components/EventsExport";
import LanguageSwitch from "@/components/LanguageSwitch";

export default function OwnerHome() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 pb-10 pt-2">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Kinrai</h1>
        <p className="mt-1 text-stone-600">
          Owner and demo view. Try either experience without the test steps.
        </p>
      </header>

      {/* Language for the demo views below (participants choose their own). */}
      <section className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-stone-600">Demo language</span>
        <LanguageSwitch />
      </section>

      <nav className="flex flex-col gap-3">
        <Link
          href="/randomizer"
          className="flex h-14 items-center justify-center rounded-2xl bg-accent font-semibold text-white shadow-sm active:bg-accent-strong"
        >
          A · Randomizer
        </Link>
        <Link
          href="/discovery"
          className="flex h-14 items-center justify-center rounded-2xl bg-accent font-semibold text-white shadow-sm active:bg-accent-strong"
        >
          B · Discovery
        </Link>
      </nav>

      <Link href="/preview" className="text-center text-sm underline">
        Preview all restaurants (card and detail view)
      </Link>

      <EventsExport />

      <section className="rounded-2xl bg-white p-4 text-sm">
        <h2 className="font-semibold">Test links</h2>
        <p className="mt-1 text-stone-600">
          Participants open /study?p=P03&amp;order=AB (P01–P99, AB or BA). Try the flow
          yourself with participant P99:
        </p>
        <ul className="mt-2 flex flex-col gap-1 underline">
          <li>
            <Link href="/study?p=P99&order=AB">P99, Randomizer first (AB)</Link>
          </li>
          <li>
            <Link href="/study?p=P99&order=BA">P99, Discovery first (BA)</Link>
          </li>
        </ul>
      </section>
    </main>
  );
}
