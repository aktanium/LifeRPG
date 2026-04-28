import { calculateLevel, calculateProgress, getRank } from "../utils/gameLogic";

function PlayerCard({ xp }) {
  const level = calculateLevel(xp);
  const progress = calculateProgress(xp);
  const rank = getRank(level);

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-2xl shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Life RPG</h1>
          <p className="text-slate-200 mt-1">Turn your real life into quests.</p>
        </div>

        <div className="text-right">
          <p className="text-sm text-slate-200">Rank</p>
          <p className="text-xl font-bold">{rank}</p>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xl font-bold">Level {level}</p>
        <p className="text-sm text-slate-200">{xp} XP total</p>

        <div className="w-full bg-slate-900 rounded-full h-4 mt-3">
          <div
            className="bg-green-400 h-4 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p className="text-sm mt-2">{progress}/100 XP to next level</p>
      </div>
    </div>
  );
}

export default PlayerCard;
