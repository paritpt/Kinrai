// Small "Made up" label shown next to made-up restaurants, so nobody
// mistakes them for real places.

export default function MockBadge() {
  return (
    <span className="ml-2 inline-block rounded-full bg-amber-100 px-2 py-0.5 align-middle text-xs font-medium text-amber-900">
      Made up
    </span>
  );
}
