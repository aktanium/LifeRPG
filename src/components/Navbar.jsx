function Navbar() {
  return (
    <nav className="card rounded-3xl px-6 py-4 mb-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center text-xl">
          ⚔️
        </div>

        <div>
          <h1 className="font-black text-xl glow-text">Life RPG</h1>
          <p className="text-xs text-slate-400">Gamified productivity dashboard</p>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-3 text-sm text-slate-300">
        <span className="panel px-4 py-2 rounded-full">Quests</span>
        <span className="panel px-4 py-2 rounded-full">XP</span>
        <span className="panel px-4 py-2 rounded-full">Boss Battle</span>
      </div>
    </nav>
  );
}

export default Navbar;
