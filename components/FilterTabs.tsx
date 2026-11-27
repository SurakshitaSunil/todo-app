import type { TaskFilter, TaskStats } from "@/lib/types";

interface FilterTabsProps {
  filter: TaskFilter;
  stats: TaskStats;
  onChange: (filter: TaskFilter) => void;
  onClearCompleted: () => void;
}

const FILTERS: { value: TaskFilter; label: string; count: keyof TaskStats }[] = [
  { value: "all", label: "All", count: "total" },
  { value: "active", label: "Active", count: "pending" },
  { value: "completed", label: "Completed", count: "completed" },
];

export default function FilterTabs({ filter, stats, onChange, onClearCompleted }: FilterTabsProps) {
  return (
    <div className="toolbar">
      <nav className="filters" aria-label="Filter tasks">
        {FILTERS.map(({ value, label, count }) => (
          <button
            key={value}
            type="button"
            className={`filters__btn${filter === value ? " filters__btn--active" : ""}`}
            aria-pressed={filter === value}
            onClick={() => onChange(value)}
          >
            {label}
            <span className="filters__count">{stats[count]}</span>
          </button>
        ))}
      </nav>

      <button type="button" className="btn btn--ghost" onClick={onClearCompleted} disabled={stats.completed === 0}>
        Clear Completed
      </button>
    </div>
  );
}
