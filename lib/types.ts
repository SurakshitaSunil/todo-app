/** A single to-do item, exactly as it is persisted to Local Storage. */
export interface Task {
  /** Unique, stable identifier. */
  id: string;
  /** The task text entered by the user (trimmed, never empty). */
  title: string;
  /** Whether the task has been marked as done. */
  completed: boolean;
  /** ISO-8601 timestamp of when the task was created. */
  createdAt: string;
  /** ISO-8601 timestamp of when the task was last completed, or null while pending. */
  completedAt: string | null;
}

export type TaskFilter = "all" | "active" | "completed";

export interface TaskStats {
  total: number;
  pending: number;
  completed: number;
}

/** Snapshot of the task store consumed by React. */
export interface TaskStoreState {
  tasks: Task[];
  /** False until tasks have been read from Local Storage (always false on the server). */
  ready: boolean;
  /** A user-facing problem with storage, if any. */
  error: string | null;
}
