import { Link } from "react-router-dom";
import type { Issue } from "../types/issue";
import { formatIssueDate } from "../types/issue";
import { StatusBadge } from "./StatusBadge";
import { PriorityBadge } from "./PriorityBadge";

type IssueCardProps = {
    issue: Issue;
};

export function IssueCard({ issue }: IssueCardProps) {
    return (
        <Link to={`/issues/${issue.id}`} className="issue-card">
        <div className="issue-card-header">
        <h3 className="issue-card-title">{issue.title}</h3>
        <StatusBadge status={issue.status} />
        </div>

        <p className="issue-card-description">{issue.description}</p>

        <div className="issue-card-tags">
        <PriorityBadge priority={issue.priority} />
        <span className="category-pill">{issue.category}</span>
        </div>

        <div className="issue-card-footer">
        <span className="issue-card-date">
        Created {formatIssueDate(issue.createdAt)}
        </span>
        <span className="card-cta">View Details →</span>
        </div>
        </Link>
    );
}
