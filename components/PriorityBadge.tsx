import type { IssuePriority } from "../types/issue";

type PriorityBadgeProps = {
    priority: IssuePriority;
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
    const priorityClass =
    priority === "High"
    ? "priority-high"
    : priority === "Medium"
    ? "priority-medium"
    : "priority-low";

    return <span className={`priority-badge ${priorityClass}`}>{priority}</span>;
}
