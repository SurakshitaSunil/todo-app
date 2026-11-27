"use client";

import { useMemo, useSyncExternalStore } from "react";
import { getServerSnapshot, getSnapshot, subscribe } from "./taskStore";
import type { TaskStats } from "./types";

export function useTasks() {
  const { tasks, ready, error } = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const stats = useMemo<TaskStats>(() => {
    const completed = tasks.filter((t) => t.completed).length;
    return { total: tasks.length, completed, pending: tasks.length - completed };
  }, [tasks]);

  return { tasks, ready, error, stats };
}

const noopSubscribe = () => () => {};

/** True only in the browser after hydration; false during SSR and the hydration pass. */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
