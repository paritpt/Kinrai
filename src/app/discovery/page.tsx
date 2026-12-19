// Experience B: Discovery page. The interactive part lives in DiscoveryScreen.

import ExperienceTitle from "@/components/ExperienceTitle";
import StudyTaskBar from "@/components/StudyTaskBar";
import DiscoveryScreen from "./DiscoveryScreen";

export default function DiscoveryPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 pb-10 pt-2">
      <StudyTaskBar experience="discovery" />
      <ExperienceTitle experience="discovery" />
      <DiscoveryScreen />
    </main>
  );
}
