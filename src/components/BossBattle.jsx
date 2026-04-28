import { useState } from "react";

function BossBattle({ boss, onCreateBoss, onResetBoss }) {
  const [name, setName] = useState("");

  function handleCreate(e) {
    e.preventDefault();

    if (!name.trim()) return;

    onCreateBoss({
      name,
      maxHp: 500,
      hp: 500,
      defeated: false,
    });

    setName("");
  }

  if (!boss) {
    return (
      <form onSubmit={handleCreate} className="card p-6 rounded-3xl border border-red-500/30">
        <h2 className="text-xl font-bold mb-2">Boss Battle</h2>
        <p className="text-slate-400 text-sm mb-4">
          Turn your biggest goal into a boss fight.
        </p>

        <input
          className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 outline-none"
          placeholder="Example: Finish Library Project"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

       <button className="w-full mt-4 btn-danger p-3 rounded-2xl font-bold">
  Create Boss
</button>
      </form>
    );
  }

  const hpPercent = Math.max((boss.hp / boss.maxHp) * 100, 0);

  return (
    <div className="bg-slate-800 p-5 rounded-2xl shadow-lg border border-red-500/30">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Boss Battle</h2>
          <p className="text-slate-400 text-sm">{boss.name}</p>
        </div>

        <button
          onClick={onResetBoss}
          className="bg-slate-700 hover:bg-slate-600 px-3 py-2 rounded-lg text-sm"
        >
          Reset Boss
        </button>
      </div>

      <div className="mt-5">
        <div className="flex justify-between text-sm mb-2">
          <span>Boss HP</span>
          <span>{boss.hp}/{boss.maxHp}</span>
        </div>

        <div className="w-full bg-slate-900 rounded-full h-5 overflow-hidden">
          <div
            className="bg-red-500 h-5 rounded-full transition-all duration-500"
            style={{ width: `${hpPercent}%` }}
          ></div>
        </div>
      </div>

      {boss.defeated && (
        <div className="mt-5 bg-yellow-500 text-slate-900 p-4 rounded-xl font-bold text-center">
          Boss defeated! Goal completed.
        </div>
      )}
    </div>
  );
}

export default BossBattle;
