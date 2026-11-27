import type { IssueStatus } from "../types/issue";

type StatusBadgeProps = {
    status: IssueStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
    const statusClass =
    status === "Open"
    ? "badge-open"
    : status === "In Progress"
    ? "badge-progress"
    : "badge-resolved";

    return <span className={`status-badge ${statusClass}`}>{status}</span>;
}
