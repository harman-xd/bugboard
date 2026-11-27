import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ISSUE_CATEGORIES,
    type Issue,
    type IssueCategory,
    type IssuePriority,
    type IssueSortOption,
    type IssueStatus,
} from "../types/issue";
import { IssueCard } from "../components/IssueCard";

type IssuesProps = {
    issues: Issue[];
};

type StatusFilter = "All" | IssueStatus;
type PriorityFilter = "All" | IssuePriority;
type CategoryFilter = "All" | IssueCategory;

const PRIORITY_RANK: Record<IssuePriority, number> = {
    High: 3,
    Medium: 2,
    Low: 1,
};

function filterAndSortIssues(
    issues: Issue[],
    searchQuery: string,
    statusFilter: StatusFilter,
    priorityFilter: PriorityFilter,
    categoryFilter: CategoryFilter,
    sortBy: IssueSortOption
): Issue[] {
    const query = searchQuery.trim().toLowerCase();

    const filtered = issues.filter((issue) => {
        const matchesSearch =
        query === "" ||
        issue.title.toLowerCase().includes(query) ||
        issue.description.toLowerCase().includes(query);

        const matchesStatus =
        statusFilter === "All" || issue.status === statusFilter;

        const matchesPriority =
        priorityFilter === "All" || issue.priority === priorityFilter;

        const matchesCategory =
        categoryFilter === "All" || issue.category === categoryFilter;

        return (
            matchesSearch && matchesStatus && matchesPriority && matchesCategory
        );
    });

    return [...filtered].sort((a, b) => {
        switch (sortBy) {
            case "newest":
                return (
                    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                );
            case "oldest":
                return (
                    new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
                );
            case "highest-priority":
                return PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority];
            case "lowest-priority":
                return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
            case "alphabetical":
                return a.title.localeCompare(b.title);
        }
    });
}

export function Issues({ issues }: IssuesProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
    const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("All");
    const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("All");
    const [sortBy, setSortBy] = useState<IssueSortOption>("newest");

    const hasActiveFilters =
    searchQuery.trim() !== "" ||
    statusFilter !== "All" ||
    priorityFilter !== "All" ||
    categoryFilter !== "All";

    const displayedIssues = filterAndSortIssues(
        issues,
        searchQuery,
        statusFilter,
        priorityFilter,
        categoryFilter,
        sortBy
    );

    const handleResetFilters = () => {
        setSearchQuery("");
        setStatusFilter("All");
        setPriorityFilter("All");
        setCategoryFilter("All");
    };

    return (
        <section className="page">
        <div className="page-header">
        <div>
        <h1>Issues</h1>
        <p className="page-subtitle">
        Showing {displayedIssues.length} of {issues.length} issues
        </p>
        </div>
        <Link to="/issues/new" className="btn btn-primary">
        + Create Issue
        </Link>
        </div>

        <div className="filters-panel">
        <div className="search-row">
        <input
        type="search"
        className="search-input"
        placeholder="Search issues by title or description..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        />
        {hasActiveFilters && (
            <button
            type="button"
            className="btn btn-secondary"
            onClick={handleResetFilters}
            >
            Clear Filters
            </button>
        )}
        </div>

        <div className="filter-controls">
        <div className="filter-field">
        <label htmlFor="status-filter">Status</label>
        <select
        id="status-filter"
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
        >
        <option value="All">All Statuses</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
        </select>
        </div>

        <div className="filter-field">
        <label htmlFor="priority-filter">Priority</label>
        <select
        id="priority-filter"
        value={priorityFilter}
        onChange={(e) =>
            setPriorityFilter(e.target.value as PriorityFilter)
        }
        >
        <option value="All">All Priorities</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
        </select>
        </div>

        <div className="filter-field">
        <label htmlFor="category-filter">Category</label>
        <select
        id="category-filter"
        value={categoryFilter}
        onChange={(e) =>
            setCategoryFilter(e.target.value as CategoryFilter)
        }
        >
        <option value="All">All Categories</option>
        {ISSUE_CATEGORIES.map((category) => (
            <option key={category} value={category}>
            {category}
            </option>
        ))}
        </select>
        </div>

        <div className="filter-field">
        <label htmlFor="sort-by">Sort By</label>
        <select
        id="sort-by"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value as IssueSortOption)}
        >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="highest-priority">Highest Priority</option>
        <option value="lowest-priority">Lowest Priority</option>
        <option value="alphabetical">Alphabetical (A-Z)</option>
        </select>
        </div>
        </div>
        </div>

        {issues.length === 0 ? (
            <div className="empty-state">
            <h3>No issues yet.</h3>
            <p>Create your first issue to start tracking bugs.</p>
            <Link to="/issues/new" className="btn btn-primary">
            Create Issue
            </Link>
            </div>
        ) : displayedIssues.length === 0 ? (
            <div className="empty-state">
            <h3>No issues found.</h3>
            <p>Try changing your filters or create a new issue.</p>
            <div className="empty-state-actions">
            <button
            type="button"
            className="btn btn-secondary"
            onClick={handleResetFilters}
            >
            Clear Filters
            </button>
            <Link to="/issues/new" className="btn btn-primary">
            Create Issue
            </Link>
            </div>
            </div>
        ) : (
            <div className="issues-grid">
            {displayedIssues.map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
            ))}
            </div>
        )}
        </section>
    );
}
