import { getAchievements } from "../utils/gameLogic";

function Achievements({ xp, quests }) {
  const achievements = getAchievements({ xp, quests });

  return (
    <div className="bg-slate-800 p-5 rounded-2xl shadow-lg">
      <h2 className="text-xl font-bold mb-4">Achievements</h2>

      {achievements.length === 0 ? (
        <p className="text-slate-400">Complete quests to unlock achievements.</p>
      ) : (
        <div className="space-y-2">
          {achievements.map((item) => (
            <div key={item} className="bg-slate-900 p-3 rounded-xl">
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Achievements;
