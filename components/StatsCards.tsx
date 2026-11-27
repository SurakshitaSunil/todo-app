import type { ReactNode } from "react";
import type { TaskStats } from "@/lib/types";
import { CheckCircleIcon, ClockIcon, ListIcon } from "./Icons";

interface StatsCardsProps {
  stats: TaskStats;
  ready: boolean;
}

interface CardProps {
  label: string;
  value: number;
  ready: boolean;
  icon: ReactNode;
  tone: "navy" | "amber" | "green";
}

function StatCard({ label, value, ready, icon, tone }: CardProps) {
  return (
    <div className={`stat stat--${tone}`}>
      <span className="stat__icon">{icon}</span>
      <div>
        <p className="stat__value">{ready ? value : "–"}</p>
        <p className="stat__label">{label}</p>
      </div>
    </div>
  );
}

export default function StatsCards({ stats, ready }: StatsCardsProps) {
  const percent = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);

  return (
    <section aria-label="Task statistics" className="stats-section">
      <div className="stats">
        <StatCard label="Total Tasks" value={stats.total} ready={ready} icon={<ListIcon />} tone="navy" />
        <StatCard label="Pending" value={stats.pending} ready={ready} icon={<ClockIcon />} tone="amber" />
        <StatCard label="Completed" value={stats.completed} ready={ready} icon={<CheckCircleIcon />} tone="green" />
      </div>

      <div className="progress">
        <div className="progress__row">
          <span>Overall progress</span>
          <span className="progress__percent">{ready ? `${percent}%` : "–"}</span>
        </div>
        <div
          className="progress__track"
          role="progressbar"
          aria-label="Completed tasks"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <div className="progress__bar" style={{ width: `${percent}%` }} />
        </div>
      </div>
    </section>
  );
}
