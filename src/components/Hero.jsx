function Hero() {
  return (
    <section className="card rounded-[2rem] p-8 mb-6 relative overflow-hidden">
      <div className="absolute -top-28 -right-20 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-28 -left-20 w-72 h-72 bg-fuchsia-500/10 rounded-full blur-3xl"></div>

      <div className="relative grid lg:grid-cols-[1.4fr_0.8fr] gap-8 items-center">
        <div>
          <div className="inline-flex items-center gap-2 panel px-4 py-2 rounded-full text-sm text-indigo-200 mb-5">
            Productivity Game System
          </div>

          <h2 className="text-4xl md:text-6xl font-black leading-tight">
            Defeat your goals like an RPG boss.
          </h2>

          <p className="text-slate-300 mt-5 max-w-2xl text-lg leading-relaxed">
            Turn boring tasks into quests, earn XP, level up your hero,
            unlock achievements, and defeat big goals through Boss Battle mode.
          </p>

          <div className="flex flex-wrap gap-3 mt-7">
            <span className="panel px-4 py-3 rounded-2xl">Daily quests</span>
            <span className="panel px-4 py-3 rounded-2xl">XP rewards</span>
            <span className="panel px-4 py-3 rounded-2xl">Rank system</span>
            <span className="panel px-4 py-3 rounded-2xl">Boss HP</span>
          </div>
        </div>

        <div className="panel rounded-[2rem] p-6">
          <p className="text-slate-400 text-sm mb-3">How it works</p>

          <div className="space-y-3">
            <div className="bg-slate-950/60 rounded-2xl p-4">
              <p className="font-bold">1. Add quest</p>
              <p className="text-sm text-slate-400">Write a real task you need to finish.</p>
            </div>

            <div className="bg-slate-950/60 rounded-2xl p-4">
              <p className="font-bold">2. Complete task</p>
              <p className="text-sm text-slate-400">Earn XP based on difficulty.</p>
            </div>

            <div className="bg-slate-950/60 rounded-2xl p-4">
              <p className="font-bold">3. Beat the boss</p>
              <p className="text-sm text-slate-400">Your big goal loses HP after every quest.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
