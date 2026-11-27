import type { Task, TaskFilter } from "@/lib/types";
import EmptyState from "./EmptyState";
import TaskItem from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  filter: TaskFilter;
  hasAnyTasks: boolean;
  ready: boolean;
  onToggle: (id: string) => void;
  onDelete: (task: Task) => void;
}

export default function TaskList({ tasks, filter, hasAnyTasks, ready, onToggle, onDelete }: TaskListProps) {
  if (!ready) {
    return (
      <div className="task-list" aria-busy="true" aria-label="Loading tasks">
        {[0, 1, 2].map((i) => (
          <div key={i} className="task task--skeleton">
            <span className="skeleton skeleton--box" />
            <span className="skeleton skeleton--line" />
          </div>
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return <EmptyState filter={filter} hasAnyTasks={hasAnyTasks} />;
  }

  return (
    <ul className="task-list" aria-label="Tasks">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}
