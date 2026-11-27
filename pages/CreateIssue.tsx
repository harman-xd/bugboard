import { useNavigate } from "react-router-dom";
import type { Issue } from "../types/issue";
import { IssueForm } from "../components/IssueForm";

type CreateIssueProps = {
    onAddIssue: (newIssue: Omit<Issue, "id" | "createdAt">) => void;
};

export function CreateIssue({ onAddIssue }: CreateIssueProps) {
    const navigate = useNavigate();

    const handleCreate = (newIssue: Omit<Issue, "id" | "createdAt">) => {
        onAddIssue(newIssue);
        navigate("/issues");
    };

    return (
        <section className="page">
        <div className="page-header">
        <div>
        <h1>Create Issue</h1>
        <p className="page-subtitle">
        Log a new bug or task for the team to track.
        </p>
        </div>
        </div>

        <div className="card-panel">
        <IssueForm
        onCreateIssue={handleCreate}
        onCancel={() => navigate("/issues")}
        />
        </div>
        </section>
    );
}
