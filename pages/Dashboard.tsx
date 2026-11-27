import { Link } from "react-router-dom";
import type { Issue } from "../types/issue";
import { StatusBadge } from "../components/StatusBadge";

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

    const recentIssues = issues.slice(0, 4);

    return (
        <section className="page">
        <div className="page-header">
        <div>
        <h1>Dashboard</h1>
        <p className="page-subtitle">
        Overview of all tracked bugs and issues.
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
            <p>No issues yet. Create your first issue to get started.</p>
            </div>
        ) : (
            <div className="recent-list">
            {recentIssues.map((issue) => (
                <Link
                key={issue.id}
                to={`/issues/${issue.id}`}
                className="recent-item"
                >
                <div>
                <div className="recent-item-title">{issue.title}</div>
                <div className="recent-item-meta">
                {issue.category} • Priority: {issue.priority} •{" "}
                {issue.createdAt}
                </div>
                </div>
                <StatusBadge status={issue.status} />
                </Link>
            ))}
            </div>
        )}
        </div>
        </section>
    );
}
