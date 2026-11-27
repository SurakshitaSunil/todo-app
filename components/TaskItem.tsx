import { formatTaskTime } from "@/lib/format";
import type { Task } from "@/lib/types";
import { CheckIcon, ClockIcon, TrashIcon } from "./Icons";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (task: Task) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const checkboxId = `task-${task.id}`;

  return (
    <li className={`task${task.completed ? " task--done" : ""}`}>
      <span className="checkbox">
        <input
          id={checkboxId}
          type="checkbox"
          className="checkbox__input"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className="checkbox__box" aria-hidden="true">
          <CheckIcon size={14} strokeWidth={3.2} />
        </span>
      </span>

      <div className="task__body">
        <label htmlFor={checkboxId} className="task__title">
          {task.title}
        </label>
        <p className="task__meta">
          <ClockIcon size={13} />
          <span>Added {formatTaskTime(task.createdAt)}</span>
          {task.completed && task.completedAt && (
            <span className="task__badge">Done {formatTaskTime(task.completedAt)}</span>
          )}
        </p>
      </div>

      <button
        type="button"
        className="icon-btn icon-btn--danger"
        onClick={() => onDelete(task)}
        aria-label={`Delete task "${task.title}"`}
        title="Delete task"
      >
        <TrashIcon size={18} />
      </button>
    </li>
  );
}
