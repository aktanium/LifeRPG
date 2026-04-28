import { useEffect, useState } from "react";
import AddQuest from "./components/AddQuest";
import QuestList from "./components/QuestList";
import PlayerCard from "./components/PlayerCard";
import StatsCard from "./components/StatsCard";
import { getXpByDifficulty } from "./utils/gameLogic";
import Achievements from "./components/Achievements";
import BossBattle from "./components/BossBattle";
import Hero from "./components/Hero";
import HeroProfile from "./components/HeroProfile";
import Navbar from "./components/Navbar";

function App() {
  const [quests, setQuests] = useState(() => {
    const saved = localStorage.getItem("life-rpg-quests");
    return saved ? JSON.parse(saved) : [];
  });

  const [xp, setXp] = useState(() => {
    const saved = localStorage.getItem("life-rpg-xp");
    return saved ? Number(saved) : 0;
  });

  const [boss, setBoss] = useState(() => {
  const saved = localStorage.getItem("life-rpg-boss");
  return saved ? JSON.parse(saved) : null;
});

  useEffect(() => {
  localStorage.setItem("life-rpg-quests", JSON.stringify(quests));
  localStorage.setItem("life-rpg-xp", String(xp));
  localStorage.setItem("life-rpg-boss", JSON.stringify(boss));
}, [quests, xp, boss]);

  function addQuest(quest) {
    setQuests([quest, ...quests]);
  }

  function completeQuest(id) {
  const quest = quests.find((q) => q.id === id);
  if (!quest || quest.completed) return;

  const earnedXp = getXpByDifficulty(quest.difficulty);

  setQuests(
    quests.map((q) =>
      q.id === id ? { ...q, completed: true } : q
    )
  );

  setXp(xp + earnedXp);

  if (boss && !boss.defeated) {
    const newHp = Math.max(boss.hp - earnedXp, 0);

    setBoss({
      ...boss,
      hp: newHp,
      defeated: newHp === 0,
    });
  }
}

  function deleteQuest(id) {
    setQuests(quests.filter((q) => q.id !== id));
  }

  function createBoss(newBoss) {
  setBoss(newBoss);
}

  function resetBoss() {
  setBoss(null);
}

function resetGame() {
  setQuests([]);
  setXp(0);
  setBoss(null);
  localStorage.clear();
}

  return (
  <div className="min-h-screen p-4 md:p-6">
    <div className="max-w-7xl mx-auto">
      <Navbar />
      <Hero />

      <div className="grid xl:grid-cols-[430px_1fr] gap-6">
        <div className="space-y-6">
          <PlayerCard xp={xp} />
          <HeroProfile xp={xp} quests={quests} />
          <StatsCard quests={quests} />
          <Achievements xp={xp} quests={quests} />

          <BossBattle
            boss={boss}
            onCreateBoss={createBoss}
            onResetBoss={resetBoss}
          />

          <AddQuest onAddQuest={addQuest} />

          <button
            onClick={resetGame}
            className="w-full panel hover:bg-slate-800/80 p-3 rounded-2xl text-slate-300"
          >
            Reset Game
          </button>
        </div>

        <QuestList
          quests={quests}
          onCompleteQuest={completeQuest}
          onDeleteQuest={deleteQuest}
        />
      </div>
    </div>
  </div>
);
}
export default App;
