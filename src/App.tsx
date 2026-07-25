import { useState } from "react";
import AmbientBackground from "./components/AmbientBackground";
import CustomCursor from "./components/CustomCursor";
import TitleCard from "./components/TitleCard";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ChapterMan from "./components/ChapterMan";
import ChapterLedger from "./components/ChapterLedger";
import ChapterArsenal from "./components/ChapterArsenal";
import ChapterWork from "./components/ChapterWork";
import ChapterMarkers from "./components/ChapterMarkers";
import ChapterTable from "./components/ChapterTable";
import CompanionDog from "./components/CompanionDog";
import { GameProvider, useGame } from "./game/GameContext";
import { ChapterGuideProvider } from "./game/ChapterGuideContext";
import AchievementToasts from "./components/AchievementToasts";
import SecretFile from "./components/SecretFile";
import KonamiListener from "./components/KonamiListener";

function TitleGate({ onDone }: { onDone: () => void }) {
  const { unlock } = useGame();
  return (
    <TitleCard
      onDone={() => {
        unlock("boot_complete");
        onDone();
      }}
    />
  );
}

function App() {
  const [booted, setBooted] = useState(false);

  return (
    <GameProvider>
      <ChapterGuideProvider>
        {!booted && <TitleGate onDone={() => setBooted(true)} />}
        <CustomCursor />
        <AmbientBackground />
        <KonamiListener />
        <AchievementToasts />
        <SecretFile />
        <CompanionDog />

        <div className="relative z-10">
          <Header />
          <Hero />
          <ChapterMan />
          <ChapterLedger />
          <ChapterArsenal />
          <ChapterWork />
          <ChapterMarkers />
          <ChapterTable />
        </div>
      </ChapterGuideProvider>
    </GameProvider>
  );
}

export default App;
