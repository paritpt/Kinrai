// A simple full-screen message, used for loading and "nothing here" states
// on the test screens.

export default function StudyMessage({ title, text }: { title: string; text?: string }) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-3 px-5 py-10">
      <h1 className="text-2xl font-semibold">{title}</h1>
      {text && <p className="text-zinc-600 dark:text-zinc-400">{text}</p>}
    </main>
  );
}
