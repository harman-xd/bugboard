import { Link, useNavigate, useParams } from "react-router-dom";
import type { Issue, IssueInput } from "../types/issue";
import { IssueForm } from "../components/IssueForm";

type EditIssueProps = {
    issues: Issue[];
    onUpdateIssue: (id: string, updatedIssue: IssueInput) => void;
};

export function EditIssue({ issues, onUpdateIssue }: EditIssueProps) {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const issue = issues.find((item) => item.id === id);

    if (!issue) {
        return (
            <section className="page">
            <div className="empty-state">
            <h2>Issue not found.</h2>
            <p>The issue you are trying to edit does not exist.</p>
            <Link to="/issues" className="btn btn-secondary">
            Back to Issues
            </Link>
            </div>
            </section>
        );
    }

    const handleSave = (updatedData: IssueInput) => {
        onUpdateIssue(issue.id, updatedData);
        navigate(`/issues/${issue.id}`);
    };

    return (
        <section className="page">
        <div className="page-header">
        <div>
        <h1>Edit Issue</h1>
        <p className="page-subtitle">
        Update details for "{issue.title}".
        </p>
        </div>
        </div>

        <div className="card-panel">
        <IssueForm
        initialValues={{
            title: issue.title,
            description: issue.description,
            priority: issue.priority,
            status: issue.status,
            category: issue.category,
        }}
        submitLabel="Save Changes"
        onSubmit={handleSave}
        onCancel={() => navigate(`/issues/${issue.id}`)}
        />
        </div>
        </section>
    );
}
