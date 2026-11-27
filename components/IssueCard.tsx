import { Link } from "react-router-dom";
import type { Issue } from "../types/issue";
import { StatusBadge } from "./StatusBadge";

type IssueCardProps = {
    issue: Issue;
};

export function IssueCard({ issue }: IssueCardProps) {
    const shortDescription =
    issue.description.length > 110
    ? `${issue.description.slice(0, 110)}...`
    : issue.description;

    const priorityClass = `priority-${issue.priority.toLowerCase()}`;

    return (
        <article className="issue-card">
        <div className="issue-card-header">
        <h3 className="issue-card-title">{issue.title}</h3>
        <StatusBadge status={issue.status} />
        </div>

        <p className="issue-card-description">{shortDescription}</p>

        <div className="issue-card-meta">
        <span>
        <strong>Priority:</strong>{" "}
        <span className={`priority-text ${priorityClass}`}>
        {issue.priority}
        </span>
        </span>
        <span>
        <strong>Category:</strong> {issue.category}
        </span>
        <span>
        <strong>Created:</strong> {issue.createdAt}
        </span>
        </div>

        <div className="issue-card-footer">
        <Link to={`/issues/${issue.id}`} className="btn btn-secondary">
        View Details
        </Link>
        </div>
        </article>
    );
}
