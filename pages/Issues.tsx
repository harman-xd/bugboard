import { useState } from "react";
import { Link } from "react-router-dom";
import type { Issue, IssueStatus } from "../types/issue";
import { IssueCard } from "../components/IssueCard";

type IssuesProps = {
    issues: Issue[];
};

type StatusFilter = "All" | IssueStatus;

export function Issues({ issues }: IssuesProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");

    const filteredIssues = issues.filter((issue) => {
        const query = searchQuery.trim().toLowerCase();
        const matchesSearch =
        query === "" ||
        issue.title.toLowerCase().includes(query) ||
        issue.description.toLowerCase().includes(query);

        const matchesStatus =
        statusFilter === "All" || issue.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const filterOptions: StatusFilter[] = [
        "All",
        "Open",
        "In Progress",
        "Resolved",
    ];

    return (
        <section className="page">
        <div className="page-header">
        <div>
        <h1>Issues</h1>
        <p className="page-subtitle">
        Showing {filteredIssues.length} of {issues.length} issues
        </p>
        </div>
        <Link to="/issues/new" className="btn btn-primary">
        + Create Issue
        </Link>
        </div>

        <div className="filters-bar">
        <input
        type="search"
        className="search-input"
        placeholder="Search issues by title or description..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="filter-buttons" role="group" aria-label="Filter by status">
        {filterOptions.map((status) => (
            <button
            key={status}
            type="button"
            className={
                statusFilter === status
                ? "filter-btn filter-btn-active"
                : "filter-btn"
            }
            onClick={() => setStatusFilter(status)}
            >
            {status}
            </button>
        ))}
        </div>
        </div>

        {filteredIssues.length === 0 ? (
            <div className="empty-state">
            <p>No issues match your current search or filter.</p>
            {(searchQuery || statusFilter !== "All") && (
                <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                    setSearchQuery("");
                    setStatusFilter("All");
                }}
                >
                Clear Filters
                </button>
            )}
            </div>
        ) : (
            <div className="issues-grid">
            {filteredIssues.map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
            ))}
            </div>
        )}
        </section>
    );
}
