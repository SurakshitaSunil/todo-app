import type { Task, TaskStoreState } from "./types";

/**
 * A tiny external store that keeps tasks in memory and mirrors them to
 * Local Storage. React reads it through `useSyncExternalStore`, which lets the
 * server render a neutral "not loaded yet" snapshot and the browser swap in the
 * saved tasks right after hydration - no hydration mismatch.
 */

export const STORAGE_KEY = "todo-app:tasks";
export const MAX_TITLE_LENGTH = 200;

const SERVER_STATE: TaskStoreState = { tasks: [], ready: false, error: null };

let state: TaskStoreState | null = null;
const listeners = new Set<() => void>();

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) return false;
  const t = value as Record<string, unknown>;
  return (
    typeof t.id === "string" &&
    typeof t.title === "string" &&
    t.title.trim().length > 0 &&
    typeof t.completed === "boolean" &&
    typeof t.createdAt === "string" &&
    !Number.isNaN(Date.parse(t.createdAt)) &&
    (t.completedAt === null || typeof t.completedAt === "string")
  );
}

function loadFromStorage(): TaskStoreState {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return {
      tasks: [],
      ready: true,
      error: "Local Storage is unavailable in this browser, so tasks won't be saved after you close the page.",
    };
  }

  if (raw === null) return { tasks: [], ready: true, error: null };

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error("Saved tasks are not a list");
    const tasks = parsed.filter(isTask);
    return {
      tasks,
      ready: true,
      error:
        tasks.length === parsed.length
          ? null
          : `${parsed.length - tasks.length} saved task(s) were damaged and have been skipped.`,
    };
  } catch {
    // Keep a copy of the unreadable data instead of silently destroying it.
    try {
      window.localStorage.setItem(`${STORAGE_KEY}:corrupt-backup`, raw);
    } catch {
      /* ignore - best effort only */
    }
    return {
      tasks: [],
      ready: true,
      error: "Your saved tasks couldn't be read, so the list has been reset.",
    };
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function onStorageEvent(event: StorageEvent) {
  // Another tab changed our tasks (or cleared storage) - reload and re-render.
  if (event.key === STORAGE_KEY || event.key === null) {
    state = loadFromStorage();
    emit();
  }
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener("storage", onStorageEvent);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorageEvent);
  };
}

export function getSnapshot(): TaskStoreState {
  if (state === null) state = loadFromStorage();
  return state;
}

export function getServerSnapshot(): TaskStoreState {
  return SERVER_STATE;
}

/** Apply a change, persist it, and notify subscribers. */
function commit(update: (tasks: Task[]) => Task[]) {
  const current = getSnapshot();
  const tasks = update(current.tasks);
  if (tasks === current.tasks) return;

  let error: string | null = null;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (err) {
    const quota = err instanceof DOMException && err.name === "QuotaExceededError";
    error = quota
      ? "Storage is full - your latest change could not be saved."
      : "Your latest change could not be saved to Local Storage.";
  }

  state = { tasks, ready: true, error };
  emit();
}

function createId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  // Fallback for non-secure contexts (e.g. opening the dev server via a LAN IP).
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Adds a task. Returns false (and changes nothing) when the title is blank. */
export function addTask(title: string): boolean {
  const clean = title.trim().replace(/\s+/g, " ").slice(0, MAX_TITLE_LENGTH);
  if (!clean) return false;

  const task: Task = {
    id: createId(),
    title: clean,
    completed: false,
    createdAt: new Date().toISOString(),
    completedAt: null,
  };
  commit((tasks) => [task, ...tasks]);
  return true;
}

export function toggleTask(id: string) {
  commit((tasks) =>
    tasks.map((t) =>
      t.id === id
        ? { ...t, completed: !t.completed, completedAt: t.completed ? null : new Date().toISOString() }
        : t,
    ),
  );
}

export function deleteTask(id: string) {
  commit((tasks) => {
    const next = tasks.filter((t) => t.id !== id);
    return next.length === tasks.length ? tasks : next;
  });
}

export function clearCompleted() {
  commit((tasks) => {
    const next = tasks.filter((t) => !t.completed);
    return next.length === tasks.length ? tasks : next;
  });
}

export function dismissError() {
  const current = getSnapshot();
  if (current.error === null) return;
  state = { ...current, error: null };
  emit();
}
