import { useState } from "react";

function AddQuest({ onAddQuest }) {
  const [title, setTitle] = useState("");
  const [difficulty, setDifficulty] = useState("easy");
  const [category, setCategory] = useState("Study");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) return;

    const quest = {
      id: Date.now(),
      title,
      difficulty,
      category,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    onAddQuest(quest);
    setTitle("");
    setDifficulty("easy");
    setCategory("Study");
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 rounded-3xl">
      <h2 className="text-xl font-bold mb-4">Create New Quest</h2>

      <input
        className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 outline-none"
        placeholder="Example: Study React for 1 hour"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select
        className="w-full mt-3 p-3 rounded-xl bg-slate-900 border border-slate-700 outline-none"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Study">Study</option>
        <option value="Health">Health</option>
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
      </select>

      <select
        className="w-full mt-3 p-3 rounded-xl bg-slate-900 border border-slate-700 outline-none"
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
      >
        <option value="easy">Easy — 20 XP</option>
        <option value="medium">Medium — 50 XP</option>
        <option value="hard">Hard — 100 XP</option>
      </select>

     <button className="w-full mt-4 btn-primary p-3 rounded-2xl font-bold">
  Add Quest
</button>
    </form>
  );
}

export default AddQuest;
