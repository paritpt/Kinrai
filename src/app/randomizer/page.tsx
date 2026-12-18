// Experience A: Randomizer page. The interactive part lives in RandomizerScreen.

import StudyTaskBar from "@/components/StudyTaskBar";
import RandomizerScreen from "./RandomizerScreen";

export default function RandomizerPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 pb-10 pt-2">
      <StudyTaskBar experience="randomizer" />
      <h1 className="text-3xl font-bold tracking-tight">Randomizer</h1>
      <RandomizerScreen />
    </main>
  );
}
