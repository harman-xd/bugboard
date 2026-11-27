export type IssueStatus = "Open" | "In Progress" | "Resolved";

export type IssuePriority = "Low" | "Medium" | "High";

export type IssueCategory =
| "UI"
| "Authentication"
| "Performance"
| "Database"
| "Security"
| "Other";

export type IssueSortOption =
| "newest"
| "oldest"
| "highest-priority"
| "lowest-priority"
| "alphabetical";

export const ISSUE_CATEGORIES: IssueCategory[] = [
    "UI",
"Authentication",
"Performance",
"Database",
"Security",
"Other",
];

export type Issue = {
    id: string;
    title: string;
    description: string;
    status: IssueStatus;
    priority: IssuePriority;
    category: IssueCategory;
    createdAt: string;
};

export type IssueInput = Omit<Issue, "id" | "createdAt">;

export function formatIssueDate(dateString: string): string {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) {
        return dateString;
    }

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}
