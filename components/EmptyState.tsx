import type { TaskFilter } from "@/lib/types";
import { ClipboardIcon, SparklesIcon } from "./Icons";

interface EmptyStateProps {
  filter: TaskFilter;
  hasAnyTasks: boolean;
}

export default function EmptyState({ filter, hasAnyTasks }: EmptyStateProps) {
  let title = "No tasks yet";
  let message = "Your list is empty. Add your first task above and start making progress!";
  let celebrate = false;

  if (hasAnyTasks && filter === "active") {
    title = "All caught up!";
    message = "Every task is complete. Take a well-earned break. 🎉";
    celebrate = true;
  } else if (hasAnyTasks && filter === "completed") {
    title = "Nothing completed yet";
    message = "Tick off a task and it will show up here.";
  }

  return (
    <div className="empty" role="status">
      <span className={`empty__icon${celebrate ? " empty__icon--celebrate" : ""}`}>
        {celebrate ? <SparklesIcon size={30} /> : <ClipboardIcon size={30} />}
      </span>
      <h2 className="empty__title">{title}</h2>
      <p className="empty__text">{message}</p>
    </div>
  );
}
