// Owner / demo home page ("/").
// Participants don't come here: they get a /study link instead.

import Link from "next/link";
import EventsExport from "@/components/EventsExport";

export default function OwnerHome() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-8 px-5 py-10">
      <header>
        <h1 className="text-3xl font-semibold">Kinrai</h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          Owner and demo view. Try either experience without the test steps.
        </p>
      </header>

      <nav className="flex flex-col gap-3">
        <Link
          href="/randomizer"
          className="flex h-14 items-center justify-center rounded-full bg-foreground font-medium text-background"
        >
          A · Randomizer
        </Link>
        <Link
          href="/discovery"
          className="flex h-14 items-center justify-center rounded-full bg-foreground font-medium text-background"
        >
          B · Discovery
        </Link>
      </nav>

      <Link href="/preview" className="text-center text-sm underline">
        Preview all restaurants (card and detail view)
      </Link>

      <EventsExport />

      <section className="rounded-2xl border border-zinc-300 p-4 text-sm dark:border-zinc-700">
        <h2 className="font-medium">Test links</h2>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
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
