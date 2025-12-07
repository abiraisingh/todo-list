"use client";

import { useEffect, useState } from "react";

export default function ActiveTasksWidget() {
  const [tasks, setTasks] = useState([]);
  const [mounted, setMounted] = useState(false);

  const loadTasksFromStorage = () => {
    try {
      const saved = localStorage.getItem("tasks");
      if (saved) {
        setTasks(JSON.parse(saved));
      } else {
        setTasks([]);
      }
    } catch (err) {
      console.error("Error reading tasks from localStorage", err);
    }
  };

  useEffect(() => {
    setMounted(true);
    loadTasksFromStorage();

    // Listen for changes from other tabs/windows
    const handleStorage = (e) => {
      if (e.key === "tasks") {
        loadTasksFromStorage();
      }
    };

    window.addEventListener("storage", handleStorage);

    // Light polling as backup (same window changes)
    const interval = setInterval(loadTasksFromStorage, 4000);

    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, []);

  const activeTasks = tasks.filter((t) => !t.completed);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-slate-50 flex items-center justify-center px-4 py-8">
      <div
        className={[
          "w-full max-w-md rounded-3xl border border-slate-700/70",
          "bg-slate-900/85 shadow-2xl shadow-slate-950/60 backdrop-blur-2xl",
          "p-5 space-y-4 transition-all duration-500 ease-out",
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        ].join(" ")}
      >
        <header className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              Active Tasks
            </h1>
            <p className="text-xs text-slate-400">
              Live from your main todo list.
            </p>
          </div>
          <div className="text-right text-xs text-slate-300">
            <p className="uppercase tracking-[0.15em] text-slate-500">Now</p>
            <Clock />
          </div>
        </header>

        <section className="rounded-2xl bg-slate-950/40 border border-slate-800/80 p-3 max-h-80 overflow-y-auto">
          {activeTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-6 text-center text-slate-400">
              <div className="h-10 w-10 rounded-2xl border border-dashed border-slate-700 flex items-center justify-center mb-2 animate-pulse">
                <span className="text-lg">✅</span>
              </div>
              <p className="text-sm font-medium">You’re all caught up!</p>
              <p className="text-xs text-slate-500 mt-1">
                No active tasks at the moment.
              </p>
            </div>
          ) : (
            <ul className="space-y-2">
              {activeTasks.map((task, index) => (
                <li
                  key={task.id}
                  style={{ transitionDelay: `${index * 40}ms` }}
                  className={[
                    "rounded-xl bg-slate-900/90 border border-slate-800/80",
                    "px-3 py-2.5 text-sm",
                    "shadow-sm shadow-slate-950/40",
                    "transition-all duration-300 ease-out",
                    "hover:border-indigo-400/80 hover:shadow-indigo-500/20",
                    "transform hover:-translate-y-[1px]",
                  ].join(" ")}
                >
                  <p className="font-medium text-slate-50 truncate">
                    {task.title}
                  </p>
                  {task.description && (
                    <p className="text-xs mt-0.5 text-slate-400 line-clamp-2">
                      {task.description}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <footer className="text-[11px] text-slate-500 text-center">
          This window can stay open as a floating widget while you work.
        </footer>
      </div>
    </main>
  );
}

function Clock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      setTime(formatted);
    };
    update();
    const id = setInterval(update, 30_000); // update every 30s
    return () => clearInterval(id);
  }, []);

  return <p className="font-mono text-xs">{time}</p>;
}
