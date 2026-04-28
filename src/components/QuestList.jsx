import { getXpByDifficulty } from "../utils/gameLogic";

function QuestList({ quests, onCompleteQuest, onDeleteQuest }) {
  if (quests.length === 0) {
    return (
      <div className="bg-slate-800 p-5 rounded-2xl text-center text-slate-400">
        No quests yet. Create your first quest.
      </div>
    );
  }

  return (
    <div className="card p-5 rounded-2xl">
      <h2 className="text-xl font-bold mb-4">Your Quests</h2>
      <div className="space-y-3">
        {quests.map((quest) => (
          <div
            key={quest.id}
            className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl flex items-center justify-between gap-3 hover:border-indigo-500/50 transition"
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs bg-indigo-600 px-2 py-1 rounded-full">
                  {quest.category || "General"}
                </span>

                <span className="text-xs bg-slate-700 px-2 py-1 rounded-full">
                  {quest.difficulty}
                </span>
              </div>

              <h3 className={quest.completed ? "line-through text-slate-500" : "font-bold"}>
                {quest.title}
              </h3>

              <p className="text-sm text-slate-400">
                Reward: {getXpByDifficulty(quest.difficulty)} XP
              </p>
            </div>

            <div className="flex gap-2">
              {!quest.completed && (
                <button
                  onClick={() => onCompleteQuest(quest.id)}
                  className="bg-green-600 hover:bg-green-700 px-3 py-2 rounded-lg text-sm"
                >
                  Done
                </button>
              )}

              <button
                onClick={() => onDeleteQuest(quest.id)}
                className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default QuestList;
