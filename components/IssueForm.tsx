import { useState } from "react";
import type { FormEvent } from "react";
import {
    ISSUE_CATEGORIES,
    type IssueCategory,
    type IssueInput,
    type IssuePriority,
    type IssueStatus,
} from "../types/issue";

type IssueFormProps = {
    initialValues?: IssueInput;
    submitLabel?: string;
    onSubmit: (issueData: IssueInput) => void;
    onCancel: () => void;
};

type FormErrors = {
    title?: string;
    description?: string;
    priority?: string;
    status?: string;
    category?: string;
};

export function IssueForm({
    initialValues,
    submitLabel = "Create Issue",
    onSubmit,
    onCancel,
}: IssueFormProps) {
    const [title, setTitle] = useState(initialValues?.title ?? "");
    const [description, setDescription] = useState(
        initialValues?.description ?? ""
    );
    const [priority, setPriority] = useState<IssuePriority | "">(
        initialValues?.priority ?? ""
    );
    const [status, setStatus] = useState<IssueStatus | "">(
        initialValues?.status ?? "Open"
    );
    const [category, setCategory] = useState<IssueCategory | "">(
        initialValues?.category ?? ""
    );
    const [errors, setErrors] = useState<FormErrors>({});

    const validate = (): FormErrors => {
        const nextErrors: FormErrors = {};

        if (!title.trim()) {
            nextErrors.title = "Title is required.";
        } else if (title.trim().length < 3) {
            nextErrors.title = "Title must contain at least 3 characters.";
        }

        if (!description.trim()) {
            nextErrors.description = "Description is required.";
        } else if (description.trim().length < 10) {
            nextErrors.description =
            "Description must contain at least 10 characters.";
        }

        if (!priority) {
            nextErrors.priority = "Priority is required.";
        }

        if (!status) {
            nextErrors.status = "Status is required.";
        }

        if (!category) {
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

        onSubmit({
            title: title.trim(),
                 description: description.trim(),
                 priority: priority as IssuePriority,
                 status: status as IssueStatus,
                 category: category as IssueCategory,
        });
    };

    return (
        <form className="issue-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
        id="title"
        type="text"
        className={errors.title ? "input-error" : ""}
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
        rows={5}
        className={errors.description ? "input-error" : ""}
        value={description}
        onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description) {
                setErrors({ ...errors, description: undefined });
            }
        }}
        placeholder="Describe what happened and how to reproduce it (at least 10 characters)..."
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
        className={errors.priority ? "input-error" : ""}
        value={priority}
        onChange={(e) => {
            setPriority(e.target.value as IssuePriority | "");
            if (errors.priority) {
                setErrors({ ...errors, priority: undefined });
            }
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
        className={errors.status ? "input-error" : ""}
        value={status}
        onChange={(e) => {
            setStatus(e.target.value as IssueStatus | "");
            if (errors.status) setErrors({ ...errors, status: undefined });
        }}
        >
        <option value="">Select status</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
        </select>
        {errors.status && <p className="error-text">{errors.status}</p>}
        </div>

        <div className="form-group">
        <label htmlFor="category">Category</label>
        <select
        id="category"
        className={errors.category ? "input-error" : ""}
        value={category}
        onChange={(e) => {
            setCategory(e.target.value as IssueCategory | "");
            if (errors.category) {
                setErrors({ ...errors, category: undefined });
            }
        }}
        >
        <option value="">Select category</option>
        {ISSUE_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
            {cat}
            </option>
        ))}
        </select>
        {errors.category && <p className="error-text">{errors.category}</p>}
        </div>
        </div>

        <div className="form-actions">
        <button type="submit" className="btn btn-primary">
        {submitLabel}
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
