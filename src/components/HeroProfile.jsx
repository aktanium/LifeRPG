import { calculateLevel, getRank } from "../utils/gameLogic";

function HeroProfile({ xp, quests }) {
  const level = calculateLevel(xp);
  const rank = getRank(level);
  const completed = quests.filter((q) => q.completed).length;

  return (
    <div className="card p-5 rounded-2xl">
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-4xl shadow-lg">
          ⚔️
        </div>

        <div>
          <p className="text-slate-400 text-sm">Your Hero</p>
          <h2 className="text-2xl font-black">Quest Warrior</h2>
          <p className="text-indigo-300">{rank} · Level {level}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-5">
        <div className="bg-slate-950/60 p-4 rounded-2xl">
          <p className="text-slate-400 text-sm">Total XP</p>
          <h3 className="text-2xl font-bold">{xp}</h3>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-2xl">
          <p className="text-slate-400 text-sm">Completed</p>
          <h3 className="text-2xl font-bold">{completed}</h3>
        </div>
      </div>
    </div>
  );
}

export default HeroProfile;
