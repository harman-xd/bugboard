import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import {
  ISSUE_CATEGORIES,
  type Issue,
  type IssueCategory,
  type IssueInput,
  type IssueStatus,
} from "./types/issue";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Issues } from "./pages/Issues";
import { CreateIssue } from "./pages/CreateIssue";
import { IssueDetails } from "./pages/IssueDetails";
import { EditIssue } from "./pages/EditIssue";

const STORAGE_KEY = "bugboard_issues";

const SAMPLE_ISSUES: Issue[] = [
  {
    id: "issue-1",
    title: "Login button does not work",
    description:
    "Clicking the Sign In button on the login page does not trigger form submission in Chrome or Safari.",
    status: "Open",
    priority: "High",
    category: "Authentication",
    createdAt: "2026-11-25T09:15:00.000Z",
  },
{
  id: "issue-2",
  title: "Navbar overlaps content",
  description:
  "On screens narrower than 768px, the top navigation bar covers the first heading of the page.",
  status: "In Progress",
  priority: "Medium",
  category: "UI",
  createdAt: "2026-11-26T14:30:00.000Z",
},
{
  id: "issue-3",
  title: "Slow query on issues search",
  description:
  "Searching through a large list of issues takes noticeably longer when multiple filters are active.",
  status: "Open",
  priority: "Low",
  category: "Performance",
  createdAt: "2026-11-27T11:00:00.000Z",
},
{
  id: "issue-4",
  title: "Dark mode button broken",
  description:
  "Toggling dark mode updates the icon state but does not apply dark theme styles to cards.",
  status: "Resolved",
  priority: "Medium",
  category: "UI",
  createdAt: "2026-11-28T08:45:00.000Z",
},
];

function normalizeCategory(value: string): IssueCategory {
  if (ISSUE_CATEGORIES.includes(value as IssueCategory)) {
    return value as IssueCategory;
  }
  if (value.toLowerCase() === "auth") {
    return "Authentication";
  }
  return "Other";
}

function loadInitialIssues(): Issue[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const parsed = JSON.parse(saved) as Issue[];
      if (Array.isArray(parsed)) {
        return parsed.map((issue) => ({
          ...issue,
          category: normalizeCategory(issue.category),
        }));
      }
    }
  } catch (error) {
    console.error("Failed to read issues from localStorage:", error);
  }
  return SAMPLE_ISSUES;
}

export function App() {
  const [issues, setIssues] = useState<Issue[]>(loadInitialIssues);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(issues));
    } catch (error) {
      console.error("Failed to save issues to localStorage:", error);
    }
  }, [issues]);

  const handleAddIssue = (newIssueData: IssueInput) => {
    const newIssue: Issue = {
      ...newIssueData,
      id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `issue-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    setIssues((prevIssues) => [newIssue, ...prevIssues]);
  };

  const handleUpdateIssue = (id: string, updatedData: IssueInput) => {
    setIssues((prevIssues) =>
    prevIssues.map((issue) =>
    issue.id === id ? { ...issue, ...updatedData } : issue
    )
    );
  };

  const handleUpdateStatus = (id: string, newStatus: IssueStatus) => {
    setIssues((prevIssues) =>
    prevIssues.map((issue) =>
    issue.id === id ? { ...issue, status: newStatus } : issue
    )
    );
  };

  const handleDeleteIssue = (id: string) => {
    setIssues((prevIssues) => prevIssues.filter((issue) => issue.id !== id));
  };

  return (
    <Layout>
    <Routes>
    <Route path="/" element={<Dashboard issues={issues} />} />
    <Route path="/issues" element={<Issues issues={issues} />} />
    <Route
    path="/issues/new"
    element={<CreateIssue onAddIssue={handleAddIssue} />}
    />
    <Route
    path="/issues/:id"
    element={
      <IssueDetails
      issues={issues}
      onUpdateStatus={handleUpdateStatus}
      onDeleteIssue={handleDeleteIssue}
      />
    }
    />
    <Route
    path="/issues/:id/edit"
    element={
      <EditIssue issues={issues} onUpdateIssue={handleUpdateIssue} />
    }
    />
    <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </Layout>
  );
}

export default App;
