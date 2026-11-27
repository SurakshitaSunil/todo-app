"use client";

import { useMemo, useState } from "react";
import { addTask, clearCompleted, deleteTask, dismissError, toggleTask } from "@/lib/taskStore";
import type { Task, TaskFilter } from "@/lib/types";
import { useTasks } from "@/lib/useTasks";
import ConfirmDialog from "./ConfirmDialog";
import FilterTabs from "./FilterTabs";
import Footer from "./Footer";
import Header from "./Header";
import { AlertIcon, XIcon } from "./Icons";
import StatsCards from "./StatsCards";
import TaskInput from "./TaskInput";
import TaskList from "./TaskList";

type PendingConfirm = { kind: "delete"; task: Task } | { kind: "clear"; count: number } | null;

export default function TodoApp() {
  const { tasks, ready, error, stats } = useTasks();
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [confirm, setConfirm] = useState<PendingConfirm>(null);

  const visibleTasks = useMemo(() => {
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  function handleConfirm() {
    if (confirm?.kind === "delete") deleteTask(confirm.task.id);
    if (confirm?.kind === "clear") clearCompleted();
    setConfirm(null);
  }

  return (
    <div className="shell">
      <Header />

      <main className="main">
        {error && (
          <div className="alert" role="alert">
            <AlertIcon size={18} />
            <p>{error}</p>
            <button type="button" className="icon-btn" onClick={dismissError} aria-label="Dismiss message">
              <XIcon size={16} />
            </button>
          </div>
        )}

        <StatsCards stats={stats} ready={ready} />

        <TaskInput onAdd={addTask} />

        <section className="card tasks" aria-labelledby="tasks-heading">
          <div className="tasks__header">
            <h2 id="tasks-heading" className="tasks__heading">
              My Tasks
            </h2>
            <FilterTabs
              filter={filter}
              stats={stats}
              onChange={setFilter}
              onClearCompleted={() => setConfirm({ kind: "clear", count: stats.completed })}
            />
          </div>

          <TaskList
            tasks={visibleTasks}
            filter={filter}
            hasAnyTasks={tasks.length > 0}
            ready={ready}
            onToggle={toggleTask}
            onDelete={(task) => setConfirm({ kind: "delete", task })}
          />
        </section>
      </main>

      <Footer />

      <ConfirmDialog
        open={confirm !== null}
        title={confirm?.kind === "clear" ? "Clear completed tasks?" : "Delete this task?"}
        confirmLabel={confirm?.kind === "clear" ? "Clear All" : "Delete"}
        message={
          confirm?.kind === "delete" ? (
            <p>
              <strong>“{confirm.task.title}”</strong> will be permanently removed. This can&apos;t be undone.
            </p>
          ) : confirm?.kind === "clear" ? (
            <p>
              {confirm.count} completed {confirm.count === 1 ? "task" : "tasks"} will be permanently removed.
            </p>
          ) : null
        }
        onConfirm={handleConfirm}
        onCancel={() => setConfirm(null)}
      />
    </div>
  );
}
