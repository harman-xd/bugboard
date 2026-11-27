import { Link } from "react-router-dom";
import type { Issue } from "../types/issue";
import { formatIssueDate } from "../types/issue";
import { StatusBadge } from "../components/StatusBadge";
import { PriorityBadge } from "../components/PriorityBadge";

type DashboardProps = {
    issues: Issue[];
};

export function Dashboard({ issues }: DashboardProps) {
    const totalCount = issues.length;
    const openCount = issues.filter((issue) => issue.status === "Open").length;
    const inProgressCount = issues.filter(
        (issue) => issue.status === "In Progress"
    ).length;
    const resolvedCount = issues.filter(
        (issue) => issue.status === "Resolved"
    ).length;
    const highPriorityCount = issues.filter(
        (issue) => issue.priority === "High"
    ).length;

    const getPercentage = (count: number): number => {
        if (totalCount === 0) return 0;
        return Math.round((count / totalCount) * 100);
    };

    const recentIssues = [...issues]
    .sort(
        (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

    const statusBreakdown = [
        { label: "Open", count: openCount, barClass: "bar-open" },
        {
            label: "In Progress",
            count: inProgressCount,
            barClass: "bar-progress",
        },
        { label: "Resolved", count: resolvedCount, barClass: "bar-resolved" },
    ];

    return (
        <section className="page">
        <div className="page-header">
        <div>
        <h1>Dashboard</h1>
        <p className="page-subtitle">
        Overview of all tracked bugs and current progress.
        </p>
        </div>
        <Link to="/issues/new" className="btn btn-primary">
        + New Issue
        </Link>
        </div>

        <div className="stats-grid">
        <div className="stat-card">
        <span className="stat-label">Total Issues</span>
        <span className="stat-value">{totalCount}</span>
        </div>
        <div className="stat-card stat-open">
        <span className="stat-label">Open</span>
        <span className="stat-value">{openCount}</span>
        </div>
        <div className="stat-card stat-progress">
        <span className="stat-label">In Progress</span>
        <span className="stat-value">{inProgressCount}</span>
        </div>
        <div className="stat-card stat-resolved">
        <span className="stat-label">Resolved</span>
        <span className="stat-value">{resolvedCount}</span>
        </div>
        <div className="stat-card stat-high">
        <span className="stat-label">High Priority</span>
        <span className="stat-value">{highPriorityCount}</span>
        </div>
        </div>

        <div className="section-block">
        <div className="section-block-header">
        <h2>Issue Status Summary</h2>
        <span className="summary-total">{totalCount} total</span>
        </div>

        <div className="status-bars">
        {statusBreakdown.map((item) => {
            const percent = getPercentage(item.count);
            return (
                <div key={item.label} className="status-bar-row">
                <div className="status-bar-label">
                <span>{item.label}</span>
                <span>
                {item.count} ({percent}%)
                </span>
                </div>
                <div className="status-bar-track">
                <div
                className={`status-bar-fill ${item.barClass}`}
                style={{ width: `${percent}%` }}
                />
                </div>
                </div>
            );
        })}
        </div>
        </div>

        <div className="section-block">
        <div className="section-block-header">
        <h2>Recent Issues</h2>
        <Link to="/issues" className="text-link">
        View all issues →
        </Link>
        </div>

        {recentIssues.length === 0 ? (
            <div className="empty-state">
            <h3>No issues yet.</h3>
            <p>Create your first issue to start tracking bugs.</p>
            <Link to="/issues/new" className="btn btn-primary">
            Create Issue
            </Link>
            </div>
        ) : (
            <div className="recent-list">
            {recentIssues.map((issue) => (
                <Link
                key={issue.id}
                to={`/issues/${issue.id}`}
                className="recent-item"
                >
                <div className="recent-item-info">
                <div className="recent-item-title">{issue.title}</div>
                <div className="recent-item-meta">
                {issue.category} • {formatIssueDate(issue.createdAt)}
                </div>
                </div>
                <div className="recent-item-badges">
                <StatusBadge status={issue.status} />
                <PriorityBadge priority={issue.priority} />
                </div>
                </Link>
            ))}
            </div>
        )}
        </div>
        </section>
    );
}
