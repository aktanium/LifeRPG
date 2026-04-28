function StatsCard({ quests }) {
  const completed = quests.filter((q) => q.completed).length;
  const active = quests.filter((q) => !q.completed).length;
  const total = quests.length;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="card p-5 rounded-2xl">
      <h2 className="text-xl font-bold mb-4">Today Progress</h2>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-slate-950/60 p-4 rounded-2xl text-center">
          <p className="text-slate-400 text-sm">Total</p>
          <h3 className="text-2xl font-bold">{total}</h3>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-2xl text-center">
          <p className="text-slate-400 text-sm">Done</p>
          <h3 className="text-2xl font-bold text-green-400">{completed}</h3>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-2xl text-center">
          <p className="text-slate-400 text-sm">Active</p>
          <h3 className="text-2xl font-bold text-yellow-400">{active}</h3>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex justify-between text-sm mb-2 text-slate-300">
          <span>Completion</span>
          <span>{progress}%</span>
        </div>

        <div className="w-full bg-slate-950 rounded-full h-4 overflow-hidden">
          <div
            className="h-4 rounded-full bg-green-400 progress-bar"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default StatsCard;
