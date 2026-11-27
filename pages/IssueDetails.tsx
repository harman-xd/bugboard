import { Link, useNavigate, useParams } from "react-router-dom";
import type { Issue, IssueStatus } from "../types/issue";
import { StatusBadge } from "../components/StatusBadge";

type IssueDetailsProps = {
    issues: Issue[];
    onUpdateStatus: (id: string, newStatus: IssueStatus) => void;
    onDeleteIssue: (id: string) => void;
};

export function IssueDetails({
    issues,
    onUpdateStatus,
    onDeleteIssue,
}: IssueDetailsProps) {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const issue = issues.find((item) => item.id === id);

    if (!issue) {
        return (
            <section className="page">
            <div className="empty-state">
            <h2>Issue not found.</h2>
            <p>The issue you are looking for may have been deleted.</p>
            <Link to="/issues" className="btn btn-secondary">
            Back to Issues
            </Link>
            </div>
            </section>
        );
    }

    const handleDelete = () => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${issue.title}"?`
        );
        if (!confirmed) return;

        onDeleteIssue(issue.id);
        navigate("/issues");
    };

    return (
        <section className="page">
        <div className="details-top-bar">
        <Link to="/issues" className="btn btn-secondary">
        ← Back to Issues
        </Link>
        </div>

        <div className="card-panel details-card">
        <div className="details-header">
        <h1>{issue.title}</h1>
        <StatusBadge status={issue.status} />
        </div>

        <div className="details-meta-grid">
        <div className="meta-item">
        <span className="meta-label">Priority</span>
        <span
        className={`priority-text priority-${issue.priority.toLowerCase()}`}
        >
        {issue.priority}
        </span>
        </div>
        <div className="meta-item">
        <span className="meta-label">Category</span>
        <span>{issue.category}</span>
        </div>
        <div className="meta-item">
        <span className="meta-label">Created Date</span>
        <span>{issue.createdAt}</span>
        </div>
        <div className="meta-item">
        <label htmlFor="status-select" className="meta-label">
        Change Status
        </label>
        <select
        id="status-select"
        className="status-select"
        value={issue.status}
        onChange={(e) =>
            onUpdateStatus(issue.id, e.target.value as IssueStatus)
        }
        >
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
        </select>
        </div>
        </div>

        <div className="details-description">
        <h2>Description</h2>
        <p>{issue.description}</p>
        </div>

        <div className="details-actions">
        {issue.status !== "Resolved" && (
            <button
            type="button"
            className="btn btn-success"
            onClick={() => onUpdateStatus(issue.id, "Resolved")}
            >
            Mark as Resolved
            </button>
        )}
        <button
        type="button"
        className="btn btn-danger"
        onClick={handleDelete}
        >
        Delete Issue
        </button>
        </div>
        </div>
        </section>
    );
}
