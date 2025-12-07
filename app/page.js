"use client";

import React, { useEffect, useState } from "react";

export default function Page() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all"); // all | active | completed
  const [mounted, setMounted] = useState(false);
  const [showWidgetButton, setShowWidgetButton] = useState(false);

  // Animate page on mount
  useEffect(() => {
    setMounted(true);
  }, []);

  // Load tasks from localStorage once
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = localStorage.getItem("tasks");
      if (saved) setTasks(JSON.parse(saved));
    } catch (err) {
      console.error("Error reading tasks from localStorage", err);
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    } catch (err) {
      console.error("Error saving tasks to localStorage", err);
    }
  }, [tasks]);

  // Try to auto-open the floating widget window once per session
  useEffect(() => {
    if (typeof window === "undefined") return;

    const alreadyOpened = sessionStorage.getItem("widgetOpened");
    if (alreadyOpened) return;

    const openWidgetWindow = () => {
      const popup = window.open(
        "/widget",
        "TodoWidget",
        [
          "popup=yes",
          "width=360",
          "height=640",
          "left=50",
          "top=50",
          "toolbar=no",
          "menubar=no",
          "status=no",
          "resizable=yes",
          "scrollbars=yes",
        ].join(",")
      );

      if (popup) {
        sessionStorage.setItem("widgetOpened", "1");
      } else {
        // Popup blocked – show fallback button
        setShowWidgetButton(true);
      }
    };

    const timer = setTimeout(openWidgetWindow, 800);
    return () => clearTimeout(timer);
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDesc = description.trim();

    if (!trimmedTitle || !trimmedDesc) {
      alert("Please fill in both title and description.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: trimmedTitle,
      description: trimmedDesc,
      completed: false,
    };

    setTasks((prev) => [newTask, ...prev]);
    setTitle("");
    setDescription("");
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const clearAll = () => {
    if (!tasks.length) return;
    if (confirm("Delete all tasks?")) {
      setTasks([]);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.length - activeCount;

  const openWidgetManually = () => {
    if (typeof window === "undefined") return;
    const popup = window.open(
      "/widget",
      "TodoWidget",
      [
        "popup=yes",
        "width=360",
        "height=640",
        "left=50",
        "top=50",
        "toolbar=no",
        "menubar=no",
        "status=no",
        "resizable=yes",
        "scrollbars=yes",
      ].join(",")
    );
    if (popup) {
      sessionStorage.setItem("widgetOpened", "1");
      setShowWidgetButton(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-slate-50 flex items-center justify-center px-4 py-10">
      <div
        className={[
          "w-full max-w-4xl rounded-3xl border border-slate-700/70",
          "bg-slate-900/75 shadow-2xl shadow-slate-950/60 backdrop-blur-2xl",
          "p-6 md:p-8 space-y-7",
          "transition-all duration-500 ease-out",
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        ].join(" ")}
      >
        {/* Header */}
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Todo Dashboard
            </h1>
            <p className="text-sm text-slate-400">
              Plan your day, track your progress, and stay focused.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <div className="inline-flex items-center gap-3 text-xs md:text-sm text-slate-200 bg-slate-900/80 px-4 py-2 rounded-full border border-slate-700/70">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Active: <strong>{activeCount}</strong>
              </span>
              <span className="hidden md:inline-block">•</span>
              <span className="inline-flex items-center gap-1">
                Completed: <strong>{completedCount}</strong>
              </span>
            </div>

            {showWidgetButton && (
              <button
                type="button"
                onClick={openWidgetManually}
                className="inline-flex items-center gap-2 rounded-full bg-slate-900/90 border border-slate-700 px-3 py-1.5 text-[11px] md:text-xs text-slate-100 hover:bg-slate-800 hover:border-indigo-400 transition-all"
              >
                <span className="text-base leading-none">🪟</span>
                <span>Open Floating Widget</span>
              </button>
            )}
          </div>
        </header>

        {/* Add Task Form */}
        <section className="rounded-2xl bg-slate-900/80 border border-slate-700/70 p-4 md:p-5 shadow-lg shadow-slate-950/40">
          <form
            onSubmit={onSubmit}
            className="flex flex-col md:grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)_auto] gap-3 md:gap-4 items-stretch"
          >
            <input
              type="text"
              placeholder="What do you need to do?"
              className="text-sm md:text-base rounded-xl border border-slate-700 bg-slate-950/70 px-3 md:px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500/80 focus:border-indigo-500 transition-all placeholder:text-slate-500"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              type="text"
              placeholder="Add a short description..."
              className="text-sm md:text-base rounded-xl border border-slate-700 bg-slate-950/70 px-3 md:px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500/80 focus:border-indigo-500 transition-all placeholder:text-slate-500"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <button
              type="submit"
              className="mt-1 md:mt-0 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 hover:from-indigo-400 hover:via-violet-400 hover:to-sky-400 active:scale-[0.96] px-4 md:px-5 py-2.5 text-sm md:text-base font-medium shadow-lg shadow-indigo-500/30 transition-all"
            >
              <span className="mr-1 text-lg leading-none">＋</span>
              Add
            </button>
          </form>
        </section>

        {/* Filters + Bulk Actions */}
        <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-sm">
          <div className="inline-flex items-center gap-2 bg-slate-900/80 border border-slate-700/70 rounded-full p-1">
            {["all", "active", "completed"].map((key) => {
              const label =
                key === "all"
                  ? "All"
                  : key === "active"
                  ? "Active"
                  : "Completed";
              const isActive = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={[
                    "px-3 md:px-4 py-1.5 rounded-full text-xs md:text-sm transition-all",
                    isActive
                      ? "bg-slate-50 text-slate-900 font-semibold shadow-sm"
                      : "text-slate-300 hover:bg-slate-800/90",
                  ].join(" ")}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2 justify-start md:justify-end">
            <button
              type="button"
              onClick={clearCompleted}
              disabled={completedCount === 0}
              className="text-xs md:text-sm px-3 py-1.5 rounded-full border border-amber-400/80 text-amber-300 hover:bg-amber-400/15 disabled:opacity-40 disabled:hover:bg-transparent transition-all"
            >
              Clear completed
            </button>
            <button
              type="button"
              onClick={clearAll}
              disabled={tasks.length === 0}
              className="text-xs md:text-sm px-3 py-1.5 rounded-full border border-red-500/80 text-red-300 hover:bg-red-500/15 disabled:opacity-40 disabled:hover:bg-transparent transition-all"
            >
              Delete all
            </button>
          </div>
        </section>

        {/* Task List */}
        <section className="rounded-2xl bg-slate-950/40 border border-slate-800/80 p-4 md:p-5 shadow-inner shadow-slate-950/60 max-h-[420px] overflow-y-auto">
          {filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center text-slate-400">
              <div className="h-12 w-12 rounded-2xl border border-dashed border-slate-700 flex items-center justify-center mb-3 animate-pulse">
                <span className="text-2xl">📝</span>
              </div>
              <p className="text-sm md:text-base font-medium">
                No tasks yet.
              </p>
              <p className="text-xs md:text-sm text-slate-500 mt-1">
                Add your first task above and get started.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {filteredTasks.map((task, index) => (
                <li
                  key={task.id}
                  style={{ transitionDelay: `${index * 40}ms` }}
                  className={[
                    "group flex items-center gap-3 rounded-xl bg-slate-900/90",
                    "border border-slate-800/80 px-3 md:px-4 py-3",
                    "hover:border-indigo-500/70 hover:shadow-lg hover:shadow-indigo-500/10",
                    "transition-all duration-300 ease-out",
                    "transform hover:-translate-y-[2px]",
                  ].join(" ")}
                >
                  {/* Toggle complete */}
                  <button
                    type="button"
                    onClick={() => toggleComplete(task.id)}
                    className={[
                      "flex-shrink-0 inline-flex h-5 w-5 rounded-full border-2 transition-all",
                      task.completed
                        ? "border-emerald-400 bg-emerald-500/90 shadow shadow-emerald-500/40"
                        : "border-slate-500 bg-slate-950",
                    ].join(" ")}
                    aria-label={
                      task.completed ? "Mark as active" : "Mark as completed"
                    }
                  >
                    {task.completed && (
                      <span className="m-auto text-[10px] leading-none text-slate-950">
                        ✓
                      </span>
                    )}
                  </button>

                  {/* Task text */}
                  <div className="flex-1 min-w-0">
                    <h3
                      className={[
                        "text-sm md:text-base font-medium truncate transition-colors",
                        task.completed
                          ? "line-through text-slate-500"
                          : "text-slate-50 group-hover:text-slate-100",
                      ].join(" ")}
                    >
                      {task.title}
                    </h3>
                    <p
                      className={[
                        "text-xs md:text-sm mt-0.5 line-clamp-2 transition-colors",
                        task.completed
                          ? "text-slate-500"
                          : "text-slate-400 group-hover:text-slate-300",
                      ].join(" ")}
                    >
                      {task.description}
                    </p>
                  </div>

                  {/* Delete button */}
                  <button
                    type="button"
                    onClick={() => deleteTask(task.id)}
                    className="flex-shrink-0 text-xs md:text-sm px-3 py-1.5 rounded-lg bg-red-500/90 hover:bg-red-400 text-white shadow shadow-red-500/40 opacity-0 group-hover:opacity-100 md:opacity-100 transition-all"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
