"use client";

// OWNER-ONLY preview: shows all 20 restaurants using the shared card and
// detail view, so you can check how every restaurant looks.
// Not part of the participant test, and it records no events.

import { useState } from "react";
import Link from "next/link";
import RestaurantCard from "@/components/RestaurantCard";
import RestaurantDetail from "@/components/RestaurantDetail";
import { getRestaurants } from "@/data/restaurants";
import { AREAS, type Restaurant } from "@/types/restaurant";

export default function PreviewPage() {
  const restaurants = getRestaurants();
  const [open, setOpen] = useState<Restaurant | null>(null);

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 py-8">
      <header>
        <Link href="/" className="text-sm underline">
          ← Owner home
        </Link>
        <h1 className="mt-2 text-3xl font-semibold">All restaurants</h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          Preview of the shared card and detail view. Tap a card to open it.
        </p>
      </header>

      {/* One section per area, in the agreed order. */}
      {AREAS.map((area) => (
        <section key={area} className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">{area}</h2>
          {restaurants
            .filter((r) => r.area === area)
            .map((r) => (
              <RestaurantCard key={r.id} restaurant={r} onOpen={setOpen} />
            ))}
        </section>
      ))}

      <RestaurantDetail restaurant={open} onClose={() => setOpen(null)} />
    </main>
  );
}
