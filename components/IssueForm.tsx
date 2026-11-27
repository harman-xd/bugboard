import { useState } from "react";
import type { FormEvent } from "react";
import type { Issue, IssuePriority, IssueStatus } from "../types/issue";

type IssueFormProps = {
    onCreateIssue: (newIssue: Omit<Issue, "id" | "createdAt">) => void;
    onCancel: () => void;
};

type FormErrors = {
    title?: string;
    description?: string;
    priority?: string;
    category?: string;
};

export function IssueForm({ onCreateIssue, onCancel }: IssueFormProps) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState<IssuePriority | "">("");
    const [status, setStatus] = useState<IssueStatus>("Open");
    const [category, setCategory] = useState("");
    const [errors, setErrors] = useState<FormErrors>({});

    const validate = (): FormErrors => {
        const nextErrors: FormErrors = {};

        if (!title.trim()) {
            nextErrors.title = "Title is required.";
        }
        if (!description.trim()) {
            nextErrors.description = "Description is required.";
        }
        if (!priority) {
            nextErrors.priority = "Please select a priority.";
        }
        if (!category.trim()) {
            nextErrors.category = "Category is required.";
        }

        return nextErrors;
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        onCreateIssue({
            title: title.trim(),
                      description: description.trim(),
                      priority: priority as IssuePriority,
                      status,
                      category: category.trim(),
        });
    };

    return (
        <form className="issue-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
        id="title"
        type="text"
        value={title}
        onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors({ ...errors, title: undefined });
        }}
        placeholder="e.g., Login button does not respond"
        />
        {errors.title && <p className="error-text">{errors.title}</p>}
        </div>

        <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
        id="description"
        rows={4}
        value={description}
        onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description)
                setErrors({ ...errors, description: undefined });
        }}
        placeholder="Describe what happened and how to reproduce it..."
        />
        {errors.description && (
            <p className="error-text">{errors.description}</p>
        )}
        </div>

        <div className="form-row">
        <div className="form-group">
        <label htmlFor="priority">Priority</label>
        <select
        id="priority"
        value={priority}
        onChange={(e) => {
            setPriority(e.target.value as IssuePriority | "");
            if (errors.priority)
                setErrors({ ...errors, priority: undefined });
        }}
        >
        <option value="">Select priority</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
        </select>
        {errors.priority && <p className="error-text">{errors.priority}</p>}
        </div>

        <div className="form-group">
        <label htmlFor="status">Status</label>
        <select
        id="status"
        value={status}
        onChange={(e) => setStatus(e.target.value as IssueStatus)}
        >
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
        </select>
        </div>

        <div className="form-group">
        <label htmlFor="category">Category</label>
        <input
        id="category"
        type="text"
        value={category}
        onChange={(e) => {
            setCategory(e.target.value);
            if (errors.category)
                setErrors({ ...errors, category: undefined });
        }}
        placeholder="e.g., UI, Auth, API"
        />
        {errors.category && <p className="error-text">{errors.category}</p>}
        </div>
        </div>

        <div className="form-actions">
        <button type="submit" className="btn btn-primary">
        Create Issue
        </button>
        <button
        type="button"
        className="btn btn-secondary"
        onClick={onCancel}
        >
        Cancel
        </button>
        </div>
        </form>
    );
}
